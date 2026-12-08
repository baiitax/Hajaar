'use client';
import {useRef} from 'react';
import {X} from 'lucide-react';
import type {Product} from '@/types/domain';
export function TextileMacroViewer({product,onClose}:{product:Product;onClose:()=>void}){
 const reticle=useRef<HTMLSpanElement>(null);
 return <div className="macro-viewer" role="dialog" aria-modal="true" aria-label={`Official product photography for ${product.name}`} onKeyDown={e=>{if(e.key==='Escape')onClose()}}>
  <div className="macro-image" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();if(reticle.current){reticle.current.style.left=`${(e.clientX-r.left)/r.width*100}%`;reticle.current.style.top=`${(e.clientY-r.top)/r.height*100}%`}}}>
   <button className="macro-close" onClick={onClose} aria-label="Return to full silhouette"><X/></button>
   <div className="macro-pattern" style={{backgroundImage:`url("${product.image}")`,backgroundSize:'contain',backgroundRepeat:'no-repeat',backgroundPosition:'center'}}/>
   <span ref={reticle} className="macro-reticle"/><span className="macro-tag">OFFICIAL PRODUCT PHOTOGRAPHY · HAJAAR.COM</span>
  </div>
  <aside className="macro-info"><span className="eyebrow">PRODUCT DETAILS · HAJAAR</span><h2>{product.name}</h2><p>{product.story}</p><dl><dt>COLLECTION</dt><dd>{product.collection}</dd><dt>PRODUCT INFORMATION</dt><dd>See the official product page for verified textile and care details.</dd><dt>AVAILABILITY</dt><dd>{product.inventory==='in_stock'?'Listed in stock on the latest catalog sync; reconfirm on Hajaar.':'Currently shown as sold out; reconfirm on Hajaar.'}</dd></dl><a className="primary" href={product.permalink} target="_blank" rel="noreferrer">VIEW PRODUCT ON HAJAAR ↗</a></aside>
 </div>
}
