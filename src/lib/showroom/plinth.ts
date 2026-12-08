/** Stable cover transform for a 1920x1080 coordinate scene. */
export function coverStage(width:number,height:number,focalX=.5,focalY=.62){
 const scale=Math.max(width/1920,height/1080);
 const clamp=(offset:number,viewport:number,scene:number)=>Math.min(0,Math.max(viewport-scene,offset));
 return {scale,x:clamp(width/2-1920*focalX*scale,width,1920*scale),y:clamp(height/2-1080*focalY*scale,height,1080*scale)};
}
