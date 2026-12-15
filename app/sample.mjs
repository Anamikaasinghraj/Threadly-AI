export function select(rows,people){
 const ids=new Map(people.map((p,i)=>[p.name,'P'+(i+1)]))
 const groups=rows.length<=120?1:5
 const out=[]
 for(let i=0;i<groups;i++){
 const start=groups===1?0:Math.round((rows.length-24)*i/4)
 rows.slice(start,start+(groups===1?120:24)).forEach((r,j)=>{
 out.push({id:start+j+1,window:i+1,who:ids.get(r.name),text:r.text.replace(/https?:\/\/\S+|\S+@\S+|\+?\d[\d -]{6,}\d/g,'[hidden]').slice(0,240)})
 })
 }
 return out
}
