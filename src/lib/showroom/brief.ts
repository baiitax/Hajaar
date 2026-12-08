/** These are customer discussion prompts, not verified product options or offers. */
export const BRIEF_OPTIONS = {
 fabric:['Kano indigo resist','Ochre Akwete weave','Saffron silk-cotton','Terracotta geometric','Raw cream Akwete'],
 cut:['Voluminous kaftan','Relaxed bubu','Tailored two-piece','Asymmetric dress'],
 length:['Floor-sweeping','Ankle length','Mid-length'],
 accent:['Woven neckline trim','Side pockets','Side slit','Brass button placket'],
 styling:['Clutch','Statement cuff','Head-wrap'],
} as const;
export type BriefKey=keyof typeof BRIEF_OPTIONS;
export type DesignBrief=Record<BriefKey,string>;
export const emptyBrief=():DesignBrief=>({fabric:'',cut:'',length:'',accent:'',styling:''});
/** Ignore arbitrary URL values; shared links carry only the bounded predefined prompts. */
export function readBrief(params:URLSearchParams):DesignBrief {
 const result=emptyBrief();
 for(const key of Object.keys(BRIEF_OPTIONS) as BriefKey[]){const value=params.get(`brief_${key}`)||'';if((BRIEF_OPTIONS[key] as readonly string[]).includes(value))result[key]=value;}
 return result;
}
export function briefLink(origin:string,slug:string,brief:DesignBrief){
 const url=new URL('/showroom',origin);url.searchParams.set('product',slug);
 for(const key of Object.keys(BRIEF_OPTIONS) as BriefKey[])if((BRIEF_OPTIONS[key] as readonly string[]).includes(brief[key]))url.searchParams.set(`brief_${key}`,brief[key]);
 return url.toString();
}
