'use client';
import {useEffect} from 'react';
import type {Product} from '@/types/domain';
/** Limit speculative downloads to two catalog neighbours on either side. */
export function useImagePreloader(products:Product[],index:number){
 useEffect(()=>{if(!products.length)return;const images:HTMLImageElement[]=[];for(let offset=-2;offset<=2;offset++){const p=products[(index+offset+products.length)%products.length];if(!p?.image)continue;const image=new Image();image.decoding='async';image.src=p.image;images.push(image)}return()=>{images.length=0}},[products,index]);
}
