import {NextRequest,NextResponse} from 'next/server';
import {z} from 'zod';
import {GET as getCatalog} from '@/app/api/catalog/route';
import {demoCart} from '@/lib/services/mock/cart-demo';
import {resolveCommerceMode} from '@/lib/services/environment';

const cookie = 'hajaar-demo-session';
const input = z.object({items:z.array(z.object({sku:z.string().min(1),size:z.string().min(1),quantity:z.number().int().min(1).max(10)})).min(1).max(20)});
const update = z.object({key:z.string().min(1),quantity:z.number().int().min(0).max(10)});
function enabled(){try{return resolveCommerceMode(process.env)==='mock'}catch{return false}}
class InvalidInput extends Error {}
function reply(request:NextRequest, action:(id:string)=>Promise<unknown>) {
  if (!enabled()) return Promise.resolve(NextResponse.json({ok:false,error:{message:'Cart integration is not configured. Shop on the official Hajaar site.'}},{status:503}));
  const existing=request.cookies.get(cookie)?.value;
  const id=existing && /^[0-9a-f-]{36}$/.test(existing)?existing:crypto.randomUUID();
  return action(id).then(data=>{const response=NextResponse.json({ok:true,data,meta:{mode:'mock',durable:false}},{headers:{'Cache-Control':'no-store'}});response.cookies.set(cookie,id,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/'});return response;}).catch((error:unknown)=>NextResponse.json({ok:false,error:{message:error instanceof Error?error.message:'Unable to update demo bag.'}},{status:error instanceof InvalidInput || error instanceof SyntaxError?400:409}));
}
export async function GET(req:NextRequest){return reply(req,async id=>demoCart.get(id))}
export async function POST(req:NextRequest){return reply(req,async id=>{const parsed=input.safeParse(await req.json());if(!parsed.success)throw new InvalidInput('Select a valid size for each piece.');const catalogResponse=await getCatalog();const catalog=await catalogResponse.json();return demoCart.add(id,catalog.data,parsed.data.items)})}
export async function PATCH(req:NextRequest){return reply(req,async id=>{const parsed=update.safeParse(await req.json());if(!parsed.success)throw new InvalidInput('Invalid cart update.');return demoCart.change(id,parsed.data.key,parsed.data.quantity)})}
