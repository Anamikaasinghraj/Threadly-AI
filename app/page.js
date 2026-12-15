'use client'
import {select} from './sample.mjs'
import {useEffect,useState,useRef,useMemo} from 'react'
import {AudioLines,ArrowUpRight,LockKeyhole,Upload,MessagesSquare,Instagram,ArrowRight,ChevronDown,Sparkles,Printer} from 'lucide-react'
import {parse,report,cues} from './chat.mjs'

const demo=['Hey how are you?','Good! Miss you 🥺','You look so cute today 😍','haha stop 😉','Coffee?','You always cancel though 😡','I feel hurt too','Sorry, my bad','Khana khaya?','Nahi 😂','I love you ❤️','Take care','You never call','Sorry jaan 😘','haha okay','You are gorgeous','I miss you','See you soon'].map((text,i)=>({name:i%2?'Kabir':'Mira',text,time:+new Date(2026,2,1+Math.floor(i/6),[8,9,12,17,20,21][i%6],10)}))
export default function Home(){
 const [data,set]=useState(null),[err,error]=useState(''),[drag,hover]=useState(false)
 const file=useRef()
 async function load(files){
 error('')
 try{
 if(!files.length)return
 if(files.reduce((s,f)=>s+f.size,0)>30000000)throw Error('Choose exports under 30 MB combined.')
 let rows=[]
 for(const f of files){
 let raw
 if(/\.zip$/i.test(f.name)){
 const {unzipSync,strFromU8}=await import('fflate')
 const parts=Object.values(unzipSync(new Uint8Array(await f.arrayBuffer()),{filter:x=>/\.txt$/i.test(x.name)&&!x.name.includes('__MACOSX')&&x.originalSize<30000000}))
 if(parts.length!==1)throw Error('Extract your ZIP and choose one chat TXT or the JSON files from one Instagram conversation.')
 raw=strFromU8(parts[0])
 }else raw=await f.text()
 rows=rows.concat(parse(raw))
 }
 if(!rows.length)throw Error('No text messages found. Check the export format.')
 set({rows:rows.sort((a,b)=>a.time-b.time)})
 }catch(e){error(e instanceof SyntaxError?'Invalid JSON. Choose an Instagram message file.':e.message)}
 }
 const [status,statusSet]=useState({})
 useEffect(()=>{fetch('/api/read').then(r=>r.json()).then(statusSet).catch(()=>statusSet({failed:true}))},[])
 const ready=status.configured&&!status.missing
 return <main><header><button className="brand" onClick={()=>set(null)}><AudioLines/>threadly</button><details className="status"><summary><i className={ready?'on':''}/>{ready?'OpenAI key set':'AI setup'} <ChevronDown size={16}/></summary><div className="panel">{ready?'Key configured. A live request checks access.':status.failed?'Server unavailable. Restart Next.js.':status.missing?'Set CHAT_ACCESS_CODE and OPENAI_API_KEY on your host.':<>Add your own key to <b>.env.local</b> as OPENAI_API_KEY. Restart the server and reload.<br/><a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer">Manage OpenAI keys ↗</a></>}</div></details></header>
 {data?<Dashboard {...data} status={status} ready={ready} reset={()=>set(null)}/>:<>
 <section className="hero">
 <article><small>CHAT ANALYSIS &nbsp; / &nbsp; VOL. 02</small>
 <h1>Read between<br/>the <em>texts.</em></h1>
 <p>Who breaks the silence? Who turns a fight into a joke? Find the patterns in your DMs, with the messages to back them up.</p>
 <button className="primary" onClick={()=>file.current.click()}><Upload/> Import chat</button>
 <button className="link" onClick={()=>set({rows:demo,sample:true})}>Try sample <ArrowUpRight size={18}/></button>
 <input ref={file} type="file" multiple hidden accept=".txt,.json,.zip" onChange={e=>{load([...e.target.files]);e.target.value=''}}/>
 {err&&<p role="alert">{err}</p>}</article>
 <aside className={drag?'over':''} onDragOver={e=>{e.preventDefault();hover(true)}} onDragLeave={()=>hover(false)} onDrop={e=>{e.preventDefault();hover(false);load([...e.dataTransfer.files])}}>
 <svg viewBox="0 0 500 420" aria-hidden="true">
 <g stroke="#24172d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
 <g transform="rotate(-11 180 170)"><path fill="#ff9775" d="M42 148Q42 43 177 43T313 148Q313 252 173 246L76 285L92 227Q42 208 42 148Z"/>
 <path d="M125 125q18 -25 35 0M196 125q18 -25 35 0" fill="none"/><path d="M143 158q38 16 72 0q-29 81 -72 0Z" fill="#28172b"/></g>
 <g transform="rotate(10 315 260)"><path fill="#d1bcff" d="M180 251Q180 149 320 149T460 251Q460 304 418 333L440 381L346 350Q180 365 180 251Z"/>
 <g fill="white"><ellipse cx="273" cy="232" rx="26" ry="35"/><ellipse cx="335" cy="232" rx="26" ry="35"/></g><ellipse cx="262" cy="226" rx="10" ry="17"/><ellipse cx="324" cy="226" rx="10" ry="17"/><path fill="none" d="M276 289q29 15 58 -5"/></g>
 <path fill="#edff80" d="M382 13l9 41 37-19-22 37 43 10-42 10 21 35-38-18-9 41-9-41-37 17 21-36-41-9 41-9-20-37 36 19Z"/>
 <path fill="#ff77ac" d="M119 374Q18 327 62 300Q86 286 101 316Q113 278 141 296Q171 315 119 374Z"/></g></svg>
 <button onClick={()=>file.current.click()}>{drag?'Release to import':'Drop a chat here · TXT, JSON or ZIP'}</button></aside></section>
 <footer><details><summary><MessagesSquare/> WhatsApp <ChevronDown/></summary><p>Export chat without media. Select the TXT or a ZIP containing one TXT.</p></details><details><summary><Instagram/> Instagram <ChevronDown/></summary><p>Export Messages as JSON, unzip and select message_*.json from one conversation.</p></details><details><summary><LockKeyhole/> Privacy <ChevronDown/></summary><p>30 MB combined. Local by default. Only send an excerpt with permission. The AI preview may still contain personal details.</p></details></footer></>}
 </main>
}
function Dashboard({rows,sample,status,ready,reset}){
 const {people,hours}=useMemo(()=>report(rows),[rows])
 const excerpt=useMemo(()=>select(rows,people),[rows,people])
 const [question,ask]=useState('')
 const [code,setCode]=useState(''),[ai,result]=useState(null),[error,fail]=useState(''),[busy,wait]=useState(false),[rate,toggle]=useState(false)
 const medians=useMemo(()=>{
 const times=new Map(people.map(p=>[p.name,[]]))
 rows.forEach((r,i)=>{const prev=rows[i-1];if(prev&&prev.name!==r.name&&r.time-prev.time<21600000)times.get(r.name).push((r.time-prev.time)/60000)})
 return people.map(p=>{const t=times.get(p.name).sort((a,b)=>a-b),n=t.length;return n?Math.round((t[Math.floor(n/2)]+t[Math.floor((n-1)/2)])/2):null})
 },[rows,people])
 async function read(){
 wait(true);fail('')
 try{const res=await fetch('/api/read',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sample:excerpt,code,question})})
 const d=await res.json();if(d.error)fail(d.error);else result(d.result)}catch{fail('Server unavailable. Retry.')}finally{wait(false)}
 }
 return <section className="report">
 <div className="row"><button onClick={reset}>← New chat</button><button onClick={()=>window.print()}><Printer size={17}/> Print / PDF</button></div>
 <small>{sample?'SAMPLE':'YOUR CHAT'} / {rows.length.toLocaleString()} MESSAGES</small>
 <h1>Inside <em>the chat.</em></h1>
 <section className="panel feature"><small>01 / OPENAI</small><h2>How you come across</h2>
 <p>Communication style, affection, humour and conflict repair for up to six speakers. A reading of this conversation, not a personality test.</p>
 {!ready&&<p className="notice">{status.missing?'Configure the server access code.':'AI is off. Open AI setup above to configure your OpenAI key.'}</p>}
 <details><summary>Review {excerpt.length} messages before sending <ChevronDown/></summary>
 <p>Up to five windows from across the chat. Sender labels replaced, texts shortened. Personal information may remain.</p>
 <pre>{excerpt.map(m=>'#'+m.id+' '+m.who+' · '+m.text).join('\n')}</pre></details>
 <label className="ask">Ask about this conversation · optional
 <textarea maxLength={400} value={question} onChange={e=>ask(e.target.value)} placeholder="Who tries to reconnect after disagreements? Use P1, P2, etc. instead of real names."/></label>
 <div className="prompts">{['Who makes the first move?', 'Is the teasing mutual?', 'Has the tone changed?'].map(q=><button key={q} onClick={()=>ask(q)}>{q}</button>)}</div>
 <p className="fine">Your question and the previewed messages go to OpenAI when you click send.</p>
 {status.locked&&<input type="password" placeholder="Private access code" value={code} onChange={e=>setCode(e.target.value)}/>}
 <button disabled={!ready||busy} className="primary" onClick={read}>{busy?'Reading your chat…':ai?'Run again':'Send sample to OpenAI'}<ArrowUpRight/></button>
 <p className="fine">Only send with permission. API charges may apply.</p>
 {error&&<p role="alert">{error}</p>}
 {ai&&<div aria-live="polite">{ai.answer&&<blockquote><b>{ai.question}</b><p>{ai.answer}</p></blockquote>}<h2>{ai.summary}</h2><div className="grid">{ai.profiles.map((p,i)=><div className="panel" key={i}><h2>{people[Number(p.who.slice(1))-1]?.name}</h2>{[['Style',p.style],['Feelings & flirting',p.emotion],['Conflict & repair',p.conflict],['Context',p.uncertainty]].map(([k,v])=><p key={k}><b>{k}</b><br/>{v}</p>)}<details><summary>Check evidence <ChevronDown/></summary>{p.ids.map(id=><blockquote key={id}>#{id} · {rows[id-1]?.text.slice(0,240)}</blockquote>)}</details></div>)}</div><p><b>Try this</b> · {ai.suggestion}</p></div>}</section>
 <small>02 / LOCAL STATS</small><h2>Conversation rhythm</h2>
 <div className="grid"><div className="panel">{people.map((p,i)=><div key={p.name}><div className="line"><b>P{i+1} · {p.name}</b>{p.n} msgs</div><progress value={p.n} max={rows.length}/><p className="fine">{p.starts} starts · Median reply {medians[i]===null?'—':medians[i]===0?'<1 min':medians[i]+' min'}</p></div>)}</div>
 <div className="panel"><h2>Peak hour · {String(hours.indexOf(Math.max(...hours))).padStart(2,'0')}:00</h2><div className="bars">{hours.map((n,i)=><div key={i} title={i+':00 · '+n} style={{height:Math.max(2,n/Math.max(...hours)*100)+'%'}}/>)}</div><div className="line">00h <span>12h</span>23h</div></div></div>
 <p className="fine">First message or a six-hour gap counts as a start. Replies measure the delay after a different sender within six hours.</p>
 <div className="row"><h2>Language patterns</h2><button onClick={()=>toggle(!rate)}>{rate?'Show counts':'Compare by %'} <ArrowRight size={16}/></button></div>
 <p>Keyword and emoji matches can miss sarcasm. Percentages use each speaker’s total. Heated words alone cannot establish who started a fight.</p>
 <div className="grid">{cues.map(([title],j)=>{
 const score=p=>p.hits[j].length/(rate?p.n:1)
 const list=[...people].sort((a,b)=>score(b)-score(a))
 return <div className="panel" key={title}><h2>{title}</h2>{list.map(p=><div className="line" key={p.name}>{p.name}<b>{rate?(100*score(p)).toFixed(1)+'%':score(p)}</b></div>)}<details><summary>Examples <ChevronDown/></summary>{list.map(p=>p.hits[j].slice(-3).map((r,k)=><blockquote key={p.name+k}>{p.name} · {r.text.slice(0,240)}</blockquote>))}{!score(list[0])&&<p>No matches</p>}</details></div>
 })}</div></section>
}

