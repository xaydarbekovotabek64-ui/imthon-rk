import {useState,useEffect,useRef,useCallback} from 'react'
import {TRACKS,DIFF} from './data.js'
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},sv=(k,v)=>localStorage.setItem(k,JSON.stringify(v))
const SEED=[['Sarah Jenkins',2940,100,108],['Elena Rostova',2710,92,124],['Marcus Vance',2640,88,132],['Priya Patel',2520,84,139]].map(([name,score,acc,time])=>({name,score,acc,time,track:'cs',date:'2025-05-14'}))
let mute=false,ctx
const beep=(f,d=.12,type='sine')=>{if(mute)return;try{ctx=ctx||new AudioContext();const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+d)}catch{}}
const fmt=s=>`${Math.floor(s/60)}m ${String(Math.round(s%60)).padStart(2,'0')}s`
function confetti(){for(let i=0;i<70;i++){const e=document.createElement('i');e.className='conf';e.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*360} 90% 62%);animation-duration:${1.8+Math.random()*2}s;animation-delay:${Math.random()*.6}s`;document.body.append(e);setTimeout(()=>e.remove(),4500)}}
function Tilt({children,className='',max=8,...p}){const r=useRef()
 const mv=e=>{const b=r.current.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;r.current.style.transform=`perspective(900px) rotateY(${(x-.5)*max}deg) rotateX(${(.5-y)*max}deg)`;r.current.style.setProperty('--mx',x*100+'%');r.current.style.setProperty('--my',y*100+'%')}
 return <div ref={r} className={'glass tilt '+className} onMouseMove={mv} onMouseLeave={()=>r.current.style.transform=''} {...p}><span className="shine"/>{children}</div>}
function Bg(){const r=useRef();useEffect(()=>{const m=e=>r.current.style.transform=`rotateY(${(e.clientX/innerWidth-.5)*4}deg) rotateX(${(e.clientY/innerHeight-.5)*-4}deg)`;addEventListener('mousemove',m);return()=>removeEventListener('mousemove',m)},[])
 return <div id="bg"><div ref={r} style={{position:'absolute',inset:0,transition:'transform .3s'}}><div className="blob b1"/><div className="blob b2"/><div className="blob b3"/><div className="grid3d"/></div></div>}

export default function App(){
 const [page,setPage]=useState('home'),[cfg,setCfg]=useState(()=>ld('cfg',{name:'alex_chen',track:'cs',diff:'medium',n:6})),[res,setRes]=useState(null),[hist,setHist]=useState(()=>ld('hist',[])),[snd,setSnd]=useState(true),[toast,setToast]=useState('')
 const xp=hist.reduce((a,h)=>a+h.xp,0),lvl=Math.floor(xp/2000)+1
 const flash=t=>{setToast(t);setTimeout(()=>setToast(''),2200)}
 const go=p=>setPage(p)
 const finish=r=>{const h=[{...r,xp:Math.round(r.score/2),date:new Date().toISOString().slice(0,10)},...hist].slice(0,50);setHist(h);sv('hist',h);setRes(r);go('results');if(r.acc>=70)confetti()}
 const Nav=({id,children})=><button className={page===id||(id==='home'&&page==='arena')?'on':''} onClick={()=>go(id)}>{children}</button>
 return <><Bg/>
 <header><div className="bar"><div style={{display:'flex',alignItems:'center',gap:20}}>
  <div className="logo hd">⌁ DevQuiz <b>Studio</b> <span className="pill">v2.4</span></div>
  <nav><Nav id="home">Quiz Arena</Nav><Nav id="board">Leaderboard</Nav><Nav id="tracks">Category Tracks</Nav><Nav id="docs">Docs/API</Nav></nav></div>
  <div style={{display:'flex',alignItems:'center',gap:12}}>
   <span className="pill hide mono">● {1400+hist.length} Active Coders</span>
   <button className="pill" onClick={()=>{mute=snd;setSnd(!snd)}} aria-label="sound">{snd?'🔊':'🔇'}</button>
   <div style={{textAlign:'right'}}><div style={{fontWeight:600}}>{cfg.name}</div><div style={{color:'var(--g2)',fontSize:11,fontWeight:600}}>Lvl {lvl} · {xp} XP</div></div></div></div></header>
 <main key={page}>
  {page==='home'&&<Home cfg={cfg} setCfg={c=>{setCfg(c);sv('cfg',c)}} start={()=>{beep(520);go('arena')}} go={go}/>}
  {page==='arena'&&<Arena cfg={cfg} finish={finish} quit={()=>go('home')}/>}
  {page==='results'&&res&&<Results r={res} cfg={cfg} go={go} flash={flash}/>}
  {page==='board'&&<Board hist={hist} cfg={cfg} go={go}/>}
  {page==='tracks'&&<Tracks hist={hist} setCfg={c=>{setCfg(c);sv('cfg',c)}} cfg={cfg} go={go}/>}
  {page==='docs'&&<Docs flash={flash}/>}
 </main>{toast&&<div className="toast">{toast}</div>}</>}

function Home({cfg,setCfg,start,go}){const set=o=>{beep(660,.06);setCfg({...cfg,...o})}
 useEffect(()=>{const k=e=>{if(e.key==='Enter'&&e.target.tagName!=='INPUT')start()};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)})
 return <><div className="hero scene"><div className="cube"><i/><i/><i/><i/><i/><i/></div><span className="pill mono">COMPETITIVE RUNTIME ENVIRONMENT</span>
  <h1 style={{margin:'14px 0'}}>Dev<span className="grad">Quiz</span> Studio</h1><p style={{color:'var(--m)',maxWidth:480,margin:'auto'}}>Real-time technical drills for engineers. Pick a track, beat the clock, climb the board.</p></div>
 <Tilt style={{maxWidth:720,margin:'auto',padding:32}} max={5}>
  <label className="lbl" style={{marginTop:0}}>$&gt; Player call-sign <span style={{float:'right',color:'var(--g2)'}}>autosaved</span></label>
  <input className="in" maxLength={18} value={cfg.name} onChange={e=>setCfg({...cfg,name:e.target.value.replace(/\s/g,'_')})}/>
  <label className="lbl">Evaluation domain</label>
  <div className="row c3">{Object.entries(TRACKS).map(([k,t])=><button key={k} className={'sel-card'+(cfg.track===k?' on':'')} onClick={()=>set({track:k})}><div className="mono" style={{color:'var(--p2)',fontSize:18}}>{t.icon}</div><b>{t.name}</b><div style={{color:'var(--m)',fontSize:12}}>{t.desc}</div></button>)}</div>
  <div className="row c2" style={{gap:20}}><div><label className="lbl">Difficulty · ×{DIFF[cfg.diff].m} XP</label><div className="row c3">{Object.entries(DIFF).map(([k,d])=><button key={k} className={'sel-card'+(cfg.diff===k?' on':'')} style={{textAlign:'center'}} onClick={()=>set({diff:k})}><b style={{textTransform:'capitalize'}}>{k}</b><div style={{fontSize:11,color:'var(--m)'}}>{d.t}s</div></button>)}</div></div>
  <div><label className="lbl">Session length</label><div className="row c3">{[4,6,8].map(n=><button key={n} className={'sel-card mono'+(cfg.n===n?' on':'')} style={{textAlign:'center'}} onClick={()=>set({n})}><b>{n}</b> Qs</button>)}</div></div></div>
  <div style={{display:'flex',gap:12,marginTop:28,flexWrap:'wrap'}}><button className="btn pri" style={{flex:1,fontSize:16}} onClick={start}>Launch Quiz Arena →</button><button className="btn ghost" onClick={()=>go('board')}>🏆 Leaderboard</button></div>
  <p className="mono" style={{color:'var(--m)',fontSize:11,marginTop:14,textAlign:'center'}}>Hotkeys in arena: [1–4] answer · [Enter] next · [F] 50:50 · [Z] freeze · [S] skip</p></Tilt></>}

function Arena({cfg,finish,quit}){
 const T=TRACKS[cfg.track],D=DIFF[cfg.diff]
 const [qs]=useState(()=>[...T.q].sort(()=>Math.random()-.5).slice(0,cfg.n))
 const [i,setI]=useState(0),[pick,setPick]=useState(null),[left,setLeft]=useState(D.t),[score,setScore]=useState(0),[streak,setStreak]=useState(0),[gone,setGone]=useState([]),[ll,setLl]=useState({f:1,z:2,s:1}),[log,setLog]=useState([]),t0=useRef(Date.now()),qt=useRef(Date.now())
 const q=qs[i],rev=pick!==null
 const answer=useCallback(c=>{if(rev)return;const ok=c===q[2],st=ok?streak+1:0,pts=ok?Math.round((100+left*5)*D.m*(1+Math.min(st-1,2)*.25)):0
  setPick(c);setStreak(st);setScore(s=>s+pts);beep(ok?880:200,ok?.2:.3,ok?'sine':'sawtooth')
  setLog(l=>[...l,{q:q[0],opts:q[1],pick:c,ans:q[2],ok,pts,why:q[3],sec:+((Date.now()-qt.current)/1000).toFixed(1)}])},[rev,q,streak,left,D.m])
 useEffect(()=>{if(rev)return;if(left<=0){answer(-1);return}const t=setTimeout(()=>setLeft(l=>+(l-.1).toFixed(1)),100);return()=>clearTimeout(t)},[left,rev,answer])
 const next=useCallback(()=>{if(!rev)return;if(i+1>=qs.length){const L=log,c=L.filter(x=>x.ok).length;finish({log:L,score,acc:Math.round(c/L.length*100),time:(Date.now()-t0.current)/1000,track:cfg.track,name:cfg.name});return}setI(i+1);setPick(null);setLeft(D.t);setGone([]);qt.current=Date.now()},[rev,i,log,score])
 const fifty=()=>{if(rev||!ll.f)return;const w=[0,1,2,3].filter(x=>x!==q[2]).sort(()=>Math.random()-.5).slice(0,2);setGone(w);setLl({...ll,f:0});beep(440,.1)}
 const freeze=()=>{if(rev||!ll.z)return;setLeft(l=>l+15);setLl({...ll,z:ll.z-1});beep(740,.1)}
 const skip=()=>{if(rev||!ll.s)return;setLl({...ll,s:0});answer(-1)}
 useEffect(()=>{const k=e=>{const c=+e.key;if(c>=1&&c<=4&&!gone.includes(c-1))answer(c-1);if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}const l=e.key.toLowerCase();if(l==='f')fifty();if(l==='z')freeze();if(l==='s')skip()};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)})
 const cls=left<=5?'c':left<=D.t*.3?'w':''
 return <><Tilt style={{padding:'16px 22px',marginBottom:16}} max={2}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:10}}>
  <div style={{display:'flex',gap:8}}><span className="pill">{T.name}</span><span className="pill" style={{color:'var(--g2)'}}>⚡ {cfg.diff}</span>{streak>1&&<span className="pill" style={{color:'#F59E0B'}}>🔥 {streak} streak</span>}</div>
  <div className={'timer '+cls}>{Math.max(left,0).toFixed(1)}s</div>
  <div style={{textAlign:'right'}} className="mono"><b style={{fontSize:20,color:'var(--g2)'}}>{score}</b> PTS<div style={{fontSize:11,color:'var(--m)'}}>Q {i+1}/{qs.length}</div></div></div>
  <div className="prog" style={{marginTop:14}}><i style={{width:(i+(rev?1:0))/qs.length*100+'%'}}/></div></Tilt>
 <Tilt style={{padding:'28px 30px'}} max={3} key={i}><span className="pill mono">ITEM-{String(i+1).padStart(4,'0')}</span>
  <h2 style={{fontSize:'clamp(20px,3vw,30px)',lineHeight:1.3,margin:'14px 0'}}>{q[0]}</h2>
  {q[4]&&<pre>{q[4]}</pre>}
  <div className="row" style={{marginTop:18,perspective:800}}>{q[1].map((o,k)=><button key={k} disabled={rev} className={'opt'+(gone.includes(k)?' gone':'')+(rev&&k===q[2]?' ok':'')+(rev&&k===pick&&k!==q[2]?' no':'')} onClick={()=>answer(k)}>
   <span className="key">{k+1}</span><span style={{flex:1}}>{o}</span>{rev&&k===q[2]&&<b style={{color:'var(--g2)'}}>✓ CORRECT</b>}{rev&&k===pick&&k!==q[2]&&<b style={{color:'var(--r)'}}>✕</b>}</button>)}</div>
  {rev&&<p style={{marginTop:16,color:'var(--m)',animation:'in .4s'}}>💡 {pick===-1?'Time is up. ':''}{q[3]}</p>}</Tilt>
 <div style={{display:'flex',justifyContent:'space-between',gap:10,flexWrap:'wrap',marginTop:16}}>
  <div style={{display:'flex',gap:8,flexWrap:'wrap'}}><button className="btn ghost" disabled={rev||!ll.f} onClick={fifty}>50:50 ({ll.f})</button><button className="btn ghost" disabled={rev||!ll.z} onClick={freeze}>+15s ({ll.z})</button><button className="btn ghost" disabled={rev||!ll.s} onClick={skip}>Skip ({ll.s})</button><button className="btn ghost" onClick={quit}>Quit</button></div>
  <button className="btn pri" disabled={!rev} style={{opacity:rev?1:.4}} onClick={next}>{i+1>=qs.length?'Finish':'Next Question'} →</button></div></>}

function Results({r,cfg,go,flash}){const [f,setF]=useState('all'),c=r.log.filter(x=>x.ok).length
 const shown=r.log.filter(x=>f==='all'||(f==='ok')===x.ok)
 const cert=()=>{const cv=document.createElement('canvas');cv.width=1000;cv.height=560;const g=cv.getContext('2d'),gr=g.createLinearGradient(0,0,1000,560);gr.addColorStop(0,'#0B0F19');gr.addColorStop(1,'#1e1b4b');g.fillStyle=gr;g.fillRect(0,0,1000,560);g.strokeStyle='#6366F1';g.lineWidth=4;g.strokeRect(24,24,952,512);g.fillStyle='#F8FAFC';g.textAlign='center';g.font='bold 54px sans-serif';g.fillText('DevQuiz Studio',500,120);g.font='26px sans-serif';g.fillStyle='#94A3B8';g.fillText('Certificate of Mastery',500,170);g.fillStyle='#34D399';g.font='bold 64px sans-serif';g.fillText(r.name,500,290);g.fillStyle='#F8FAFC';g.font='30px monospace';g.fillText(`${TRACKS[r.track].name} · ${r.score} pts · ${r.acc}%`,500,370);g.fillStyle='#94A3B8';g.font='20px sans-serif';g.fillText(new Date().toDateString(),500,470);const a=document.createElement('a');a.href=cv.toDataURL();a.download='devquiz-certificate.png';a.click();flash('Certificate downloaded ✓')}
 return <><Tilt style={{padding:36,display:'flex',flexWrap:'wrap',gap:30,alignItems:'center',justifyContent:'space-between'}} max={3}>
  <div style={{flex:1,minWidth:260}}><span className="pill">🎉 {r.acc>=70?'OUTSTANDING RUN':'KEEP GRINDING'}, {r.name.toUpperCase()}</span><h1 style={{fontSize:'clamp(32px,5vw,52px)',margin:'14px 0'}}>Session <span className="grad">Mastery</span> Complete</h1>
   <div style={{display:'flex',gap:10,flexWrap:'wrap'}}><button className="btn pri" onClick={()=>go('arena')}>↻ Play Again</button><button className="btn ghost" onClick={()=>go('home')}>Change Settings</button><button className="btn ghost" onClick={cert}>🎖 Share Certificate</button></div></div>
  <div className="ring" style={{'--v':r.acc}}><div><div><b className="mono" style={{fontSize:42}}>{r.acc}%</b><div className="mono" style={{fontSize:11,color:'var(--g2)'}}>RANK {r.acc>=90?'S':r.acc>=70?'A':'B'}-TIER</div></div></div></div></Tilt>
 <div className="row c4" style={{margin:'16px 0'}}>{[['Total score',r.score],['Accuracy',`${c} / ${r.log.length}`],['Time',fmt(r.time)],['Avg / Q',(r.time/r.log.length).toFixed(1)+'s']].map(([a,b])=><Tilt key={a} className="stat" style={{padding:16}} max={12}><span className="lbl" style={{margin:0}}>{a}</span><b>{b}</b></Tilt>)}</div>
 <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'28px 0 12px',flexWrap:'wrap',gap:8}}><h2>Question Breakdown</h2><div style={{display:'flex',gap:6}}>{[['all',`All (${r.log.length})`],['ok',`Correct (${c})`],['no',`Incorrect (${r.log.length-c})`]].map(([k,l])=><button key={k} className={'btn ghost'} style={f===k?{background:'var(--hi)',color:'var(--t)'}:{}} onClick={()=>setF(k)}>{l}</button>)}</div></div>
 <div className="row">{shown.map((x,n)=><Tilt key={n} style={{padding:20,borderColor:x.ok?'rgba(16,185,129,.3)':'rgba(244,63,94,.35)'}} max={2}><div style={{display:'flex',justifyContent:'space-between'}}><span className="pill" style={{color:x.ok?'var(--g2)':'var(--r)'}}>{x.ok?'✓ Correct':'✕ Incorrect'}</span><span className="mono" style={{color:'var(--m)'}}>{x.sec}s · {x.ok?'+'+x.pts:0} pts</span></div>
  <h3 style={{margin:'12px 0'}}>{x.q}</h3><div className="row c2"><div className="stat" style={{borderColor:x.ok?'var(--g)':'var(--r)'}}><span className="lbl" style={{margin:0}}>Your answer</span>{x.pick<0?'— (no answer)':x.opts[x.pick]}</div>{!x.ok&&<div className="stat" style={{borderColor:'var(--g)'}}><span className="lbl" style={{margin:0}}>Correct</span>{x.opts[x.ans]}</div>}</div><p style={{color:'var(--m)',marginTop:10}}>💡 {x.why}</p></Tilt>)}</div></>}

function Board({hist,cfg,go}){const all=[...SEED,...hist.map(h=>({...h,me:1}))].sort((a,b)=>b.score-a.score||a.time-b.time).slice(0,8)
 return <><div className="hero" style={{paddingBottom:10}}><span className="pill mono">● LIVE GLOBAL STANDINGS</span><h1 style={{fontSize:44,margin:'12px 0'}}>Top <span className="grad">Leaderboard</span></h1></div>
 <div className="podium">{[1,0,2].map(p=>{const e=all[p];return e&&<Tilt key={p} style={{padding:20,textAlign:'center',borderColor:p===0?'#F59E0B':'var(--line)',paddingTop:p===0?36:20}} max={14}><div style={{fontSize:30}}>{['🥇','🥈','🥉'][p]}</div><b className="hd">{e.name}{e.me?' (YOU)':''}</b><div className="mono" style={{fontSize:28,fontWeight:700,color:'var(--g2)'}}>{e.score}</div><div className="mono" style={{color:'var(--m)',fontSize:12}}>{e.acc}% · {fmt(e.time)}</div></Tilt>})}</div>
 <Tilt style={{padding:'8px 20px'}} max={1}><table><thead><tr><th>Rank</th><th>Player</th><th>Date</th><th>Time</th><th>Points</th></tr></thead><tbody>{all.map((e,n)=><tr key={n} className={e.me?'me':''} style={{animationDelay:n*70+'ms'}}><td className="mono">#{n+1}</td><td><b>{e.name}</b>{e.me&&<span className="pill" style={{marginLeft:8}}>YOU</span>}</td><td className="mono">{e.date}</td><td className="mono">{fmt(e.time)}</td><td className="mono" style={{color:'var(--g2)',fontWeight:700}}>{e.score}</td></tr>)}</tbody></table></Tilt>
 <button className="btn pri" style={{marginTop:20}} onClick={()=>go('home')}>⚔ Challenge Top Score</button></>}

function Tracks({hist,cfg,setCfg,go}){return <><h1 style={{marginBottom:20}}>Category <span className="grad">Tracks</span></h1><div className="row c3">{Object.entries(TRACKS).map(([k,t])=>{const h=hist.filter(x=>x.track===k),best=Math.max(0,...h.map(x=>x.score)),avg=h.length?Math.round(h.reduce((a,x)=>a+x.acc,0)/h.length):0
 return <Tilt key={k} style={{padding:24}} max={14}><div className="mono" style={{fontSize:30,color:'var(--p2)'}}>{t.icon}</div><h3 style={{margin:'8px 0 4px'}}>{t.name}</h3><p style={{color:'var(--m)'}}>{t.desc} · {t.q.length} questions</p>
  <div className="prog" style={{margin:'16px 0 8px'}}><i style={{width:avg+'%'}}/></div><div className="mono" style={{fontSize:12,color:'var(--m)'}}>{h.length} runs · best {best} · avg {avg}%</div>
  <button className="btn pri" style={{marginTop:16,width:'100%'}} onClick={()=>{setCfg({...cfg,track:k});go('arena')}}>Start track</button></Tilt>})}</div></>}

function Docs({flash}){return <><h1 style={{marginBottom:20}}>Docs <span className="grad">/ API</span></h1><Tilt style={{padding:28}} max={2}><h3>Question format</h3><p style={{color:'var(--m)',margin:'8px 0'}}>Each track in <code className="mono">src/data.js</code> is an array of tuples:</p>
 <pre>{`['Question text',\n ['A', 'B', 'C', 'D'],\n 2,            // correct index (0-3)\n 'Explanation',\n 'optional code snippet']`}</pre><h3 style={{marginTop:18}}>Scoring</h3><p style={{color:'var(--m)'}}>points = (100 + secondsLeft × 5) × difficulty × streak bonus (up to ×1.5). Persistence: <code className="mono">localStorage</code> keys <code className="mono">cfg</code>, <code className="mono">hist</code>.</p>
 <button className="btn ghost" style={{marginTop:16}} onClick={()=>{localStorage.removeItem('hist');location.reload()}}>Reset all progress</button></Tilt></>}
