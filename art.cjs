const fs=require('fs'), sharp=require('sharp'),run=require('util').promisify(require('child_process').execFile)
const files=new Set(['025','133','132'])
for(const f of fs.readdirSync('.cache').filter(f=>/^[a-z]+$/.test(f))) for(const m of fs.readFileSync('.cache/'+f,'latin1').matchAll(/pokemon\/small\/([^"]+)\.png/g))files.add(m[1])
async function get(id){
 const dest='public/'+id+'.webp'
 if(fs.existsSync(dest))return
 const art='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/'+parseInt(id)+'.png'
 const special='https://www.serebii.net/pokemonpokopia/pokemon/small/'+id+'.png'
 try{
 await run('curl.exe',['--max-time','20','-fsSL','--retry','1',id.includes('-')?special:art,'-o','.cache/'+id+'.png'])
 await sharp('.cache/'+id+'.png').resize(['025','133','132'].includes(id)?400:232,null,{withoutEnlargement:true}).webp({quality:87}).toFile(dest)
 }catch{console.log('failed',id)}
}
const list=[...files]
Promise.all(Array.from({length:6},async()=>{while(list.length)await get(list.shift())}))
