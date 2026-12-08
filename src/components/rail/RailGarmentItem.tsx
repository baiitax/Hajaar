'use client';
import {ArrowUpRight} from 'lucide-react';
import type {Product} from '@/types/domain';
import {formatPrice} from '@/lib/currency';
import {useShop} from '@/stores/shop';
import {GarmentVisual} from '@/components/product/GarmentVisual';
/** Studio photography is intentionally matted, not portrayed as a cutout. */
export function RailGarmentItem({product,onSelect,priority=false}:{product:Product;onSelect:(p:Product,source:HTMLElement)=>void;priority?:boolean}){
 const currency=useShop(s=>s.currency);
 return <button type="button" data-rail-source={product.slug} className="rail-item" onClick={e=>onSelect(product,e.currentTarget)} aria-label={`Inspect ${product.name}, ${formatPrice(product.price,currency)}`}><div className="hanger-layer"><div className="hanger"><span/></div></div><div className="rail-garment"><GarmentVisual product={product} priority={priority}/></div><span className="rail-name">{product.name}</span><small>{formatPrice(product.price,currency)}</small><span className="rail-meta">{product.inventory!=='in_stock'?'ARCHIVE / SOLD OUT':'THE HAJAAR COLLECTION'}</span><span className="rail-hover-badge">VIEW <ArrowUpRight size={12}/></span></button>;
}
