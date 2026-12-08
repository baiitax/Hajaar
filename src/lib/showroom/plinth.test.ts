import {describe,it,expect} from 'vitest';
import {coverStage} from './plinth';
describe('plinth coordinate cover',()=>{
 for(const [width,height] of [[1440,810],[390,800],[1920,600],[768,1024]]){
  it(`covers ${width}x${height} without distorting the shared coordinate space`,()=>{
   const {scale,x,y}=coverStage(width,height);
   expect(1920*scale).toBeGreaterThanOrEqual(width);
   expect(1080*scale).toBeGreaterThanOrEqual(height);
   expect(x).toBeLessThanOrEqual(0);
   expect(y).toBeLessThanOrEqual(0);
   expect(x+1920*scale).toBeGreaterThanOrEqual(width-0.0001);
   expect(y+1080*scale).toBeGreaterThanOrEqual(height-0.0001);
  });
 }
});
