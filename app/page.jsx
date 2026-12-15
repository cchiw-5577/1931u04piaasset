'use client'
import {useState,useRef,useEffect} from 'react'
import {Search,Heart,BookOpen,Gift,SlidersHorizontal,X,ChevronDown,Info,ExternalLink,Sprout,Flower2,Cloud,Package,Shuffle} from 'lucide-react'
import data from '../data.json'
const [cats,mons,items]=data
const base='https://www.serebii.net/pokemonpokopia/'
const pokemon=Object.entries(mons).map(([id,[name,en,slug,tags]])=>({id,name,en,slug,tags,num:parseInt(id),pic:'/'+id+'.webp'})).sort((a,b)=>a.num-b.num||a.id.length-b.id.length)
const gifts=Object.entries(items).map(([id,[name,tags]])=>({id,name,tags,slug:id})).sort((a,b)=>a.name.localeCompare(b.name))
function Tags({tags}){
 return <div className="tags">{tags.map(t=><span key={t} className={'t'+(t==='cutestuff'?1:t==='groupactivities'?2:t==='lotsofnature'?0:t==='lotsofwater'?3:t==='softstuff'?4:t.length%5)}>{cats[t][0]}</span>)}</div>
}
function Scene(){return <div className="scene" aria-hidden="true">
<Cloud className="cloud" fill="white" size={86}/><Cloud className="cloud second" fill="white" size={59}/>
<div className="hill"/><div className="hill near"/>
<img src="/133.webp" className="eevee" alt=""/><img src="/025.webp" className="pika" alt=""/><img src="/132.webp" className="ditto" alt=""/>
{[4,14,36,68,91,97].map((l,i)=><Flower2 key={l} style={{left:l+'%',bottom:(i%3)*10+6,color:i%2?'#fff':'#ffec87'}} size={19+i%3*5}/>)}</div>}
export default function Page(){
 const [mode,change]=useState(0),[q,search]=useState(''),[cat,filter]=useState(''),[only,show]=useState(false),[saved,save]=useState([]),[current,select]=useState(null),[limit,more]=useState(30)
 const dialog=useRef(null)
 useEffect(()=>{try{save(JSON.parse(localStorage.pokopia||'[]'))}catch{}},[])
 function toggle(id){const next=saved.includes(id)?saved.filter(k=>k!==id):[...saved,id];save(next);try{localStorage.pokopia=JSON.stringify(next)}catch{}}
 function reset(m=0){change(m);search('');filter('');more(30)}
 function open(x){select(x);dialog.current.showModal();dialog.current.scrollTop=0}
 const query=q.trim().toLowerCase().replace(/^#/,'')
 const results=(mode?gifts:pokemon).filter(x=>(!only||saved.includes(x.id))&&(!cat||x.tags.includes(cat))&&[x.name,x.en,x.num?.toString().padStart(3,'0'),...x.tags.flatMap(t=>cats[t])].some(v=>v?.toLowerCase().includes(query)))
 const related=current?.tags?(current.pic?gifts:pokemon).map(x=>({...x,shared:x.tags.filter(t=>current.tags.includes(t))})).filter(x=>x.shared.length).sort((a,b)=>b.shared.length-a.shared.length):[]
 function heart(x){const on=saved.includes(x.id);return <button className={'heart '+(on?'liked':'')} aria-label={(on?'取消收藏':'收藏')+x.name} aria-pressed={on} onClick={()=>toggle(x.id)}><Heart size={21} fill={on?'currentColor':'none'}/></button>}
 return <>
 <header><nav><button className="brand" onClick={()=>{reset();show(false)}}><i/>Pokopia</button>
 <button className={'save '+(only?'selected':'')} aria-pressed={only} onClick={()=>{show(!only);reset(mode)}}><Heart size={18} fill={only?'currentColor':'none'}/>我的收藏{saved.length?' '+saved.length:''}</button>
 <button aria-label="關於圖鑑" onClick={()=>open('info')}><Info size={22}/></button></nav></header>
 <main><section className="hero"><Scene/><div className="intro"><h1>寶可夢喜好圖鑑</h1><p>查查牠喜歡什麼，挑一份合心意的禮物！</p>
 <label><Search size={22}/><input type="search" value={q} placeholder={mode?'搜尋英文物品名稱或喜好':'搜尋寶可夢名稱、編號或喜好'} onChange={e=>{search(e.target.value);more(30)}}/></label></div></section>
 <div className="bar">{['寶可夢','物品'].map((v,i)=><button key={i} className={mode===i?'active':''} onClick={()=>reset(i)}>{i?<Gift/>:<BookOpen/>}{v}</button>)}
 <div className="filter"><SlidersHorizontal size={18}/><select aria-label="篩選喜好" value={cat} onChange={e=>{filter(e.target.value);more(30)}}><option value="">全部喜好</option>{Object.entries(cats).map(([k,[v]])=><option value={k} key={k}>{v}</option>)}</select><ChevronDown size={17}/></div></div>
 <div className="meta">{only?'我的收藏 · ':''}共 {results.length} {mode?'種物品':'筆寶可夢資料'}<button disabled={!results.length} onClick={()=>open(results[Math.floor(Math.random()*results.length)])}><Shuffle size={16}/>隨機看看</button></div>
 <div className={'grid '+(mode?'objects':'')}>{results.slice(0,limit).map(x=><article key={x.id}>
 {x.pic&&<small>#{String(x.num).padStart(3,'0')}</small>}{heart(x)}
 <button className="card" onClick={()=>open(x)}>{x.pic?<img loading="lazy" src={x.pic} alt=""/>:<Package size={36}/>}<strong>{x.name}</strong>{x.en&&<em>{x.en}</em>}<Tags tags={x.tags}/></button></article>)}</div>
 {results.length>limit&&<button className="more" onClick={()=>more(limit+30)}>顯示更多</button>}
 {!results.length&&<center><Sprout/><p>{only?'目前沒有符合的收藏，試試切換分頁或點愛心收藏。':'沒有符合的結果，試試其他關鍵字。'}</p><button className="more" onClick={()=>{reset(mode);show(false)}}>查看全部</button></center>}
 <footer>資料來源 <a href={base+'favorites.shtml'} target="_blank">Serebii.net</a> ・ <a href="https://pokeapi.co/" target="_blank">PokéAPI</a>　非官方圖鑑</footer></main>
 <dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><div className="inside"><button className="close" aria-label="關閉" onClick={()=>dialog.current.close()}><X/></button>
 {current==='info'?<><h2>關於圖鑑</h2><p>挑選符合寶可夢喜好的禮物或家具，有助於提升友好度或居家舒適度。點開卡片可查看相關物品與寶可夢，依共同喜好數排列。</p><p>本圖鑑整理自 <a href={base+'favorites.shtml'}>Serebii Favorites</a>，原始清單仍在更新。喜好為自譯，物品保留英文。編號使用全國圖鑑，特殊型態可參考英文名稱。</p><p>收藏只存在目前瀏覽器。名稱與圖片來自 PokéAPI、Serebii。© Pokémon / Nintendo / Creatures / GAME FREAK</p></>:current&&<>
 {current.pic&&<img src={current.pic} alt=""/>}<h2>{current.name}</h2><em>{current.en}</em><Tags tags={current.tags}/>
 <a target="_blank" href={base+(current.pic?'pokedex/':'items/')+current.slug+'.shtml'}>Serebii 原文 <ExternalLink size={14}/></a>
 <h3>{current.pic?'符合喜好的物品':'喜歡這件物品的寶可夢'}（{related.length}）</h3>
 {related.map(x=><button className="row" key={x.id} onClick={()=>open(x)}>{x.pic&&<img loading="lazy" src={x.pic} alt=""/>}<div>{x.name}{x.id.includes('-')&&x.pic?' '+x.en:''}<Tags tags={x.shared}/></div></button>)}</>}</div></dialog>
 </>
}
