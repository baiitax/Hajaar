'use client';
import {useEffect,useState} from 'react';
import type {Product} from '@/types/domain';
import {BRIEF_OPTIONS,emptyBrief,readBrief,briefLink,type BriefKey} from '@/lib/showroom/brief';
const tabs:{id:BriefKey;label:string}[]=[{id:'fabric',label:'Fabric'},{id:'cut',label:'Cut'},{id:'length',label:'Length'},{id:'accent',label:'Accents'},{id:'styling',label:'Styling'}];
/** Design preferences for a conversation, not a purchasable or rendered configuration. */
export function ConfiguratorPanel({product,onInspect}:{product:Product;onInspect:()=>void}){
 const [brief,setBrief]=useState(emptyBrief);const [tab,setTab]=useState<BriefKey>('fabric');const [expanded,setExpanded]=useState(false);const [share,setShare]=useState('');const [status,setStatus]=useState('');
 useEffect(()=>{setBrief(readBrief(new URLSearchParams(window.location.search)))},[]);
 const message=`Hello HAJAAR Stylist, I would like to discuss a custom design inspired by ${product.name} (SKU ${product.sku}). ${tabs.filter(t=>brief[t.id]).map(t=>`${t.label}: ${brief[t.id]}`).join('; ')||'I would like to discuss fabric and fit options.'} Please confirm availability and pricing.\n\nProduct: ${product.permalink}\nPhoto: ${product.image}`;
 const toggle=(value:string)=>{setBrief(current=>({...current,[tab]:current[tab]===value?'':value}));setShare('');setStatus('')};
 const createShare=async()=>{const url=briefLink(window.location.origin,product.slug,brief);setShare(url);try{await navigator.clipboard.writeText(url);setStatus('Link copied.')}catch{setStatus('Select the link below to copy it.')}};
 return <aside className="configurator" aria-label="Custom design discussion">
  <div className="config-heading"><div><span className="config-kicker">THE HAJAAR ATELIER</span><h2>Your custom brief</h2></div><button className="config-toggle" type="button" aria-expanded={expanded} aria-controls="custom-brief-controls" onClick={()=>setExpanded(v=>!v)}>{expanded?'CLOSE':'EXPLORE'} <span aria-hidden="true">{expanded?'−':'+'}</span></button></div>
  <div className="config-product"><span className="config-kicker">SELECTED PIECE</span><h3>{product.name}</h3><p>{product.story}</p></div><p className="config-subtitle">Explore a custom brief for a personal consultation.</p>
  <div id="custom-brief-controls" className={`config-body ${expanded?'config-open':''}`}>
   <div className="config-tabs" role="group" aria-label="Design brief section">{tabs.map(t=><button key={t.id} type="button" aria-pressed={tab===t.id} onClick={()=>setTab(t.id)}>{t.label}</button>)}</div>
   <p className="config-instruction">Choose one idea to discuss. Tap again to clear.</p>
   <div className="config-options">{BRIEF_OPTIONS[tab].map(option=><button key={option} type="button" aria-pressed={brief[tab]===option} onClick={()=>toggle(option)}><span>{option}</span><span aria-hidden="true">{brief[tab]===option?'✓':'+'}</span></button>)}</div>
   <div className="config-disclaimer"><strong>Concept brief only</strong><p>Selections do not alter the photograph. Custom availability, fit and pricing require confirmation from HAJAAR. The bag adds the standard catalog item only.</p></div>
   <button type="button" className="config-inspect" onClick={onInspect}>INSPECT PRODUCT PHOTOGRAPH ↗</button>
   <a className="config-stylist" target="_blank" rel="noreferrer" href={`https://wa.me/2349076666283?text=${encodeURIComponent(message)}`}>DISCUSS WITH A STYLIST ↗</a>
   <button type="button" className="config-share" onClick={createShare}>SHARE THIS BRIEF ↗</button>
   {share&&<label className="config-link">Shareable link<input readOnly value={share} onFocus={e=>e.currentTarget.select()}/></label>}
   <span role="status" className="config-status">{status}</span>
  </div>
 </aside>
}
