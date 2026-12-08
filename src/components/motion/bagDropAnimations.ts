'use client';
import {gsap} from '@/lib/gsap';
export const reducedMotion=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Purely presentational: the cart has already been confirmed before this timeline starts. */
export function animateTote(rear:HTMLElement,front:HTMLElement,garments:HTMLElement[],done:()=>void){
 const back=rear.querySelector('.tote-back') as HTMLElement|null;
 gsap.set([rear,front],{y:0,autoAlpha:1});
 const dest=(back||rear).getBoundingClientRect();
 gsap.set([rear,front],{y:180,autoAlpha:0});
 const tl=gsap.timeline({onComplete:done});
 tl.to([rear,front],{y:0,autoAlpha:1,duration:.38,ease:'power3.out'});
 garments.forEach((g,i)=>{const start=g.getBoundingClientRect();const dx=dest.left+dest.width/2-(start.left+start.width/2);const dy=dest.top+dest.height*.62-(start.top+start.height/2);tl.to(g,{x:dx,y:dy,scale:.16,rotation:i%2?7:-6,autoAlpha:0,duration:.55,ease:'power2.in'},.32+i*.18)});
 const catchAt=.32+Math.max(0,garments.length-1)*.18+.48;
 tl.to([rear,front],{scaleY:.96,transformOrigin:'50% 100%',duration:.09},catchAt).to([rear,front],{scaleY:1,y:-4,duration:.18,ease:'power3.out'}).to([rear,front],{y:180,autoAlpha:0,duration:.3,ease:'power2.in',delay:.3});
 return()=>{tl.kill()};
}
