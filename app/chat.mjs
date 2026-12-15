function decode(s){
 if(!/^[\x00-\xff]+$/.test(s))return s
 try{return new TextDecoder('utf8',{fatal:true}).decode(Uint8Array.from(s,c=>c.charCodeAt(0)))}catch{return s}
}
export function parse(raw){
 raw=raw.replace(/^\uFEFF/,'').trim()
 if(raw.startsWith('{')){
 const data=JSON.parse(raw)
 if(!Array.isArray(data.messages))throw Error('Choose an Instagram message_1.json file.')
 return data.messages.filter(m=>m.sender_name&&typeof m.content==='string'&&Number.isFinite(m.timestamp_ms)).map(m=>({name:decode(m.sender_name),text:decode(m.content),time:m.timestamp_ms})).sort((a,b)=>a.time-b.time)
 }
 const rows=[]
 let last,us=false
 const pattern=/^\[?(\d{1,2})[./-](\d{1,2})[./-](\d{2,4}),?\s+(\d{1,2}):(\d\d)(?::\d\d)?\s*([ap]\.?m\.?)?\]?\s*(?:[-–]\s*)?(.*)$/i
 const lines=raw.replace(/[\u200e\u200f\u202a-\u202e]/g,'').replace(/[\u202f\xa0]/g,' ').split(/\r?\n/)
 for(const l of lines)if(+l.match(pattern)?.[2]>12)us=true
 for(const l of lines){
 const m=l.match(pattern)
 if(!m){if(last)last.text+='\n'+l;continue}
 last=null
 let [,d,b,y,h,min,ap,body]=m
 if(us)[d,b]=[b,d]
 const i=body.indexOf(': ')
 if(i<1)continue
 if(ap)h=h%12+(/^p/i.test(ap)?12:0)
 const text=body.slice(i+2)
 if(/media omitted|attached:|this message was deleted/i.test(text))continue
 last={name:body.slice(0,i).trim(),text,time:+new Date(+y<100?2000+ +y:+y,b-1,+d,+h,+min)}
 rows.push(last)
 }
 return rows
}
export const cues=[
 ['Heated language',/shut up|hate you|fed up|angry|stop it|you always|you never|gussa|bakwas|chup|pagal hai|नाराज़|गुस्सा|😡|🤬/i],
 ['Flirty lines',/cute|hot look|gorgeous|beautiful|handsome|crush|kiss|pretty|flirt|jaan\b|sundar|खूबसूरत|😘|😍|😉/i],
 ['Emotional expression',/miss you|love you|hurt|sad\b|cry|lonely|feel |happy|yaad|dukh|pyaar|dil\b|याद|प्यार|😭|🥺|💔|❤️/i],
 ['Apologies',/sorry|apologi|my bad|maaf|galti meri|माफ/i],
 ['Checking in',/you ok|how are you|take care|khana|kaise ho|sab thik|sab theek|घर पहुंचे/i],
 ['Laughter',/haha|lol\b|lmao|hehe|😂|🤣/i]]
export function report(rows){
 const people=new Map(),hours=Array(24).fill(0)
 rows.forEach((r,i)=>{
 if(!people.has(r.name))people.set(r.name,{name:r.name,n:0,starts:0,hits:cues.map(()=>[])})
 const p=people.get(r.name)
 p.n++
 if(!i||r.time-rows[i-1].time>=21600000)p.starts++
 hours[new Date(r.time).getHours()]++
 cues.forEach(([,re],j)=>{if(re.test(r.text))p.hits[j].push(r)})
 })
 return {people:[...people.values()].sort((a,b)=>b.n-a.n),hours}
}
