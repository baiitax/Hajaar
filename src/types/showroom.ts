/** Approved product-specific plinth assets only; absent data must not be invented. */
export interface PlinthRenderAsset {
 mode:'cutout'|'composite';
 angles:{front:string;side?:string;back?:string;turntableFrames?:string[]};
 motionClipUrl?:string;
 /** Optional until an authentic high-resolution textile image is supplied. */
 macroTextureUrl?:string;
 plinthOffsetY?:number;
}
export interface ShowroomHotspot {id:string;label:string;detail:string;xPercent:number;yPercent:number;zoomTarget?:1.4|2|4}
