const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8'), write=fs.writeFileSync
let data=[],seen=new Set(),license=read('LICENSE-Lucide').replace('---','===')
function add(g,n,body){
 if(seen.has(body))return
 seen.add(body)
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="'+n+'">\n'+body+'\n</svg>'
 let dir='svg/'+g+'/'+n[0]
 fs.mkdirSync(dir,{recursive:true})
 write(dir+'/'+n+'.svg',s+(g==='lucide'?'\n<!--\n'+license+'\n-->':''))
 data.push([g,n,s])
}
for(let line of read('originals.txt').trim().split('\n')){
 let [n,...d]=line.split(' ');add('inkdrop',n,'  <path d="'+d.join(' ')+'"/>')
}
for(let [n,paths] of Object.entries(require('lucide').icons)){
 if(paths.some(([t,o])=>o.fill))continue
 add('lucide',n.replace(/([a-z0-9])([A-Z])/g,'$1-$2').replace(/([a-z])(\d)/g,'$1-$2').toLowerCase(),paths.map(([t,o])=>'  <'+t+' '+Object.entries(o).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('\n'))
}
write('index.html',read('gallery.template').replace('/*DATA*/',()=>JSON.stringify(data)).replace('/*LICENSE*/',()=>JSON.stringify(license)))
console.log(data.length,new Set(data.map(x=>x[1])).size)
