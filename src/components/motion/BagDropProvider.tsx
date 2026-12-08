'use client';
import {createContext,useCallback,useContext,useLayoutEffect,useMemo,useRef,useState} from 'react';
import type {ReactNode,CSSProperties} from 'react';
import type {BagDropController,BagDropRequest} from './bagDropTypes';
import {animateTote} from './bagDropAnimations';

const Context=createContext<BagDropController|null>(null);
export function BagDropProvider({children}:{children:ReactNode}){
 const [request,setRequest]=useState<BagDropRequest|null>(null);
 const [busy,setBusy]=useState(false);
 const token=useRef(0);const lock=useRef(false);
 const start=useCallback((r:BagDropRequest)=>{if(lock.current)return false;lock.current=true;setBusy(true);token.current+=1;setRequest(r);return true},[]);
 const finish=useCallback(()=>{request?.onComplete?.();setRequest(null);lock.current=false;setBusy(false)},[request]);
 const value=useMemo(()=>({drop:start,busy}),[start,busy]);
 return <Context.Provider value={value}>{children}{request&&<ToteOverlay key={token.current} request={request} onDone={finish}/>}</Context.Provider>;
}
function ToteOverlay({request,onDone}:{request:BagDropRequest;onDone:()=>void}){
 const rear=useRef<HTMLDivElement>(null);const front=useRef<HTMLDivElement>(null);const garments=useRef<(HTMLDivElement|null)[]>([]);const done=useRef(onDone);done.current=onDone;
 useLayoutEffect(()=>{if(!rear.current||!front.current)return;return animateTote(rear.current,front.current,garments.current.filter((x):x is HTMLDivElement=>!!x),()=>done.current())},[request]);
 return <div className="tote-overlay" aria-hidden="true">
  <div className="linen-tote tote-rear" ref={rear}><div className="tote-handle left"/><div className="tote-handle right"/><div className="tote-back"/></div>
  {request.items.map((item,i)=><div key={`${item.garmentId}-${i}`} ref={el=>{garments.current[i]=el}} className="tote-garment" style={{position:'fixed',left:item.sourceRect.left,top:item.sourceRect.top,width:Math.max(32,item.sourceRect.width),height:Math.max(48,item.sourceRect.height),'--cloth':item.tone||'#384b65'} as CSSProperties}><img src={item.imageSrc} alt="" onError={e=>{e.currentTarget.style.display='none'}}/><span>{item.label}</span></div>)}
  <div className="linen-tote tote-foreground" ref={front}><div className="tote-front"><span>HAJAAR <i>• LAGOS •</i></span><div className="weave"/></div></div>
  <span className="tote-caption">A PIECE, BEAUTIFULLY KEPT</span>
 </div>;
}
export function useBagDrop(){const value=useContext(Context);if(!value)throw new Error('useBagDrop must be used inside BagDropProvider');return value}
