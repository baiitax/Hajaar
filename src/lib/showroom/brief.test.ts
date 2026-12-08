import {describe,it,expect} from 'vitest';
import {emptyBrief,readBrief,briefLink} from './brief';
describe('shareable design discussion brief',()=>{
 it('round-trips approved choices with the selected catalog slug',()=>{
  const brief={...emptyBrief(),fabric:'Kano indigo resist',length:'Ankle length'};
  const url=new URL(briefLink('https://example.com','rana-kaftan',brief));
  expect(url.searchParams.get('product')).toBe('rana-kaftan');expect(readBrief(url.searchParams)).toEqual(brief);
 });
 it('ignores unrecognized or injected query values',()=>{
  const params=new URLSearchParams({brief_fabric:'<script>',brief_cut:'Relaxed bubu'});
  expect(readBrief(params).fabric).toBe('');expect(readBrief(params).cut).toBe('Relaxed bubu');
 });
});
