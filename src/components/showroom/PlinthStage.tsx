'use client';
import {useEffect,useLayoutEffect,useRef,useState,type CSSProperties} from 'react';
import type {PlinthRenderAsset} from '@/types/showroom';
import {coverStage} from '@/lib/showroom/plinth';

/** Decorative coordinate stage. Product art is rendered here only when an approved asset is supplied. */
export function PlinthStage({asset=null}:{asset?:PlinthRenderAsset|null}){
 const root=useRef<HTMLDivElement>(null);
 const [viewport,setViewport]=useState({width:0,height:0});
 const [loaded,setLoaded]=useState<PlinthRenderAsset|null>(null);
 useLayoutEffect(()=>{const node=root.current;if(!node)return;const measure=()=>setViewport({width:node.clientWidth,height:node.clientHeight});measure();const observer=new ResizeObserver(measure);observer.observe(node);return()=>observer.disconnect()},[]);
 useEffect(()=>{let active=true;if(!asset){setLoaded(null);return}const image=new Image();image.src=asset.angles.front;const ready=typeof image.decode==='function'?image.decode():new Promise<void>((resolve,reject)=>{image.onload=()=>resolve();image.onerror=()=>reject()});ready.then(()=>{if(active)setLoaded(asset)}).catch(()=>{if(active)setLoaded(null)});return()=>{active=false}},[asset]);
 const {scale,x,y}=coverStage(viewport.width,viewport.height);
 const stageStyle={transform:`translate3d(${x}px,${y}px,0) scale(${scale})`,opacity:viewport.width?1:0} as CSSProperties;
 return <div ref={root} className="plinth-stage" aria-hidden="true"><div className="atelier-coordinate-stage" style={stageStyle}>
  <img className="plinth-room" src="/assets/showroom/showroom-empty-bg.jpg" alt="" decoding="async" />
  {loaded?.mode==='composite'&&<img key={loaded.angles.front} className="plinth-composite" src={loaded.angles.front} alt="" />}
  {loaded?.mode==='cutout'&&<><div className="plinth-shadow"/><img key={loaded.angles.front} className="plinth-cutout" style={{bottom:`calc(23.8% + ${loaded.plinthOffsetY||0}px)`}} src={loaded.angles.front} alt="" /></>}
 </div></div>;
}
