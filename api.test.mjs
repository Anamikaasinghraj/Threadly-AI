import test from 'node:test'
import assert from 'node:assert/strict'
import {select} from './app/sample.mjs'
import {POST} from './app/api/read/route.js'
const sample=select(Array.from({length:500},()=>({name:'Mira',text:'hey 9823456789'})),[{name:'Mira'}])
test('five windows, redaction, coverage',()=>{
 assert.equal(sample.length,120)
 assert.equal(sample[119].id,500)
 assert.equal(sample[0].text,'hey [hidden]')
})
test('missing key, quota and simulated OpenAI response',async t=>{
 const request=()=>POST(new Request('http://localhost/api/read',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sample,code:'test'})}))
 process.env.CHAT_ACCESS_CODE='test'
 process.env.OPENAI_API_KEY=''
 assert.equal((await request()).status,503)
 process.env.OPENAI_API_KEY='test'
 const mock=t.mock.method(globalThis,'fetch',async()=>Response.json({error:{code:'insufficient_quota'}},{status:429}))
 assert.match((await (await request()).json()).error,/billing/)
 mock.mock.mockImplementation(async()=>Response.json({output:[{content:[{type:'output_text',text:JSON.stringify({profiles:[{who:'P1',ids:[1,999]}]})}]}]}))
 assert.deepEqual((await (await request()).json()).result.profiles[0].ids,[1])
})
