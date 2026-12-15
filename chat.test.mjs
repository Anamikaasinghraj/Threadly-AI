import test from 'node:test'
import assert from 'node:assert/strict'
import {parse,report} from './app/chat.mjs'
test('Android and iOS, multiline, AM/PM, media and starts',()=>{
const rows=parse('13/12/26, 9:00 am - A: hello\nagain\n13/12/26, 10:01 am - A: <Media omitted>\n[13/12/26, 9:01:21 PM] B: sorry jaan 😘')
assert.equal(rows.length,2)
assert.equal(rows[0].text,'hello\nagain')
assert.equal(new Date(rows[1].time).getHours(),21)
const b=report(rows).people[1]
assert.equal(b.starts,1)
assert.equal(b.hits[1].length,1)
assert.equal(b.hits[3].length,1)
})
test('Insta Unicode and ordering',()=>{
const rows=parse(JSON.stringify({messages:[{sender_name:'A',content:'hi',timestamp_ms:2},{sender_name:'B',content:Buffer.from('😭').toString('latin1'),timestamp_ms:1}]}))
assert.equal(rows[0].text,'😭')
assert.equal(report(rows).people[0].hits[2].length,1)
})
test('unsupported input',()=>assert.deepEqual(parse('random text'),[]))
import {checkAccess} from './app/access.mjs'
test('AI locked in production without a code',()=>{
 assert.equal(checkAccess('',undefined,true),503)
 assert.equal(checkAccess('',undefined,false),200)
 assert.equal(checkAccess('wrong','secret',true),403)
 assert.equal(checkAccess('secret','secret',true),200)
})
