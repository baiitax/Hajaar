'use client';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
let registered=false;
export function ensureGsap(){if(!registered){gsap.registerPlugin(Flip,ScrollTrigger);registered=true;}return {gsap,Flip,ScrollTrigger};}
export {gsap,Flip,ScrollTrigger};
ensureGsap();
