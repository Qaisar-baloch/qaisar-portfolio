import { useState, useEffect } from 'react'
import { discover, snapshot } from './catalog'

export default function Catalog(){
  const [items,setItems]=useState(snapshot)
  const [status,setStatus]=useState('Saved index')
  const [query,search]=useState('')
  const [group,select]=useState('')
  const [expanded,expand]=useState(false)
  useEffect(()=>{
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),10000)
    discover(controller.signal).then(result=>{
      setItems(result)
      setStatus('From GitHub')
    }).catch(()=>{}).finally(()=>clearTimeout(timer))
    return ()=>{clearTimeout(timer);controller.abort()}
  },[])
  const filtered=items.filter(x=>(!group||group===x.group)&&
    [x.name.replace(/[-_]/g,' '),x.name,x.description,x.group].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <section className="index-panel" aria-label="Public repositories">
    <div className="index-tools">
      <input type="search" aria-label="Search projects" placeholder="Search projects…" value={query} onChange={e=>search(e.target.value)}/>
      <select aria-label="Project category" value={group} onChange={e=>select(e.target.value)}>
        <option value="">All categories</option>
        {[...new Set(items.map(x=>x.group))].sort().map(g=><option key={g}>{g}</option>)}
      </select>
      <span aria-live="polite">{status} · {filtered.length} / {items.length}</span>
    </div>
    <div className="index-grid">
      {filtered.slice(0,expanded?undefined:6).map(x=>
        <a key={x.name} href={'https://github.com/Qaisar-baloch/'+x.name} target="_blank" rel="noreferrer">
          <small>{x.group} ↗</small><strong>{x.name.replace(/[-_]/g,' ')}</strong>
          <span>{x.description}</span>
        </a>)}
    </div>
    {!filtered.length && <p>No matches. Try another keyword or category.</p>}
    {filtered.length>6 && <button className="button button-quiet" onClick={()=>expand(!expanded)}>{expanded?'Show fewer':'Show all '+filtered.length+' repositories'}</button>}
  </section>
}
