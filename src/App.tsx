import {useMemo,useState} from 'react'
import {Heart,Activity,Sparkles} from 'lucide-react'
import {functions} from './data/functions'
import Graph from './components/Graph'
export default function App(){
  const [id,setId]=useState(1),[likes,setLikes]=useState<number[]>([1])
  const f=functions.find(x=>x.id===id) ?? functions[0]
  const liked=likes.includes(id)
  const groups=useMemo(()=>Array.from(new Set(functions.map(x=>x.generation))).map(g=>({generation:g,family:functions.find(x=>x.generation===g)!.family,items:functions.filter(x=>x.generation===g)})),[])
  const evaluate=useMemo(()=>((x:number)=>f.evaluate(x,2,3)),[f])
  return <main className="shell">
    <header><div className="logo">ƒ <b>POKÉMATH</b></div><small>POKÉDEX MATEMÁTICA · BETA</small></header>
    <section className="hero"><small><Sparkles size={14}/> TU ENCICLOPEDIA MATEMÁTICA</small><h1>Descubrí cómo<br/><em>se comportan</em>.</h1><p>Explorá 37 funciones organizadas en 8 generaciones. Conocé sus propiedades y experimentá con sus gráficas.</p></section>
    <nav><span>EXPLORAR</span><span><Heart size={14}/> COLECCIÓN · {likes.length}</span></nav>
    <section className="layout"><aside><small>CATÁLOGO · 37 FUNCIONES</small><h2>Generaciones</h2>{groups.map(group=><section className="generation" key={group.generation}><small>{group.generation}</small><h3>{group.family}</h3>{group.items.map(x=><button className={id===x.id?'chosen':''} onClick={()=>setId(x.id)} key={x.id}><small>N.º {String(x.id).padStart(3,'0')}</small><b>{x.name}</b></button>)}</section>)}</aside>
      <article><section className="card"><div className="cardtop"><small>POKÉDEX / N.º {String(id).padStart(3,'0')} · {f.generation}</small><button className="heart" onClick={()=>setLikes(v=>liked?v.filter(n=>n!==id):[...v,id])}><Heart fill={liked?'currentColor':'none'}/></button></div><small className="type">{f.family.toUpperCase()}</small><h2>{f.name}</h2><div className="formula">{f.formula}</div><p>{f.description}</p><div className="traits">{f.traits.map(t=><span key={t}>{t}</span>)}</div></section>
        <section className="lab"><div className="labtitle"><div><small><Activity size={13}/> LABORATORIO</small><h2>Explorá su gráfica</h2></div><small>● EN VIVO</small></div><div className="graph"><Graph evaluate={evaluate} color={f.color}/></div><div className="equation">FAMILIA <b>{f.family}</b><span>{f.generation}</span></div></section></article>
    </section><footer>POKÉMATH <span>APRENDER ES EXPERIMENTAR.</span></footer>
  </main>
}
