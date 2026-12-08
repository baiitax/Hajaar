'use client';
import type {CSSProperties} from 'react';
import type {Product} from '@/types/domain';
export function GarmentVisual({product,zoom=1,detail=false}:{product:Product;zoom?:number;detail?:boolean}){
 return <div data-product={product.slug} data-flip-id={detail?`rail-${product.slug}`:undefined} className={`garment product-photo-frame category-${product.category.toLowerCase()}`} style={{'--zoom':zoom} as CSSProperties} aria-label={product.alt} role="img">
  <img className="product-photo" src={product.image} alt={product.alt} loading={detail?'eager':'lazy'} referrerPolicy="strict-origin-when-cross-origin"/>
 </div>
}
