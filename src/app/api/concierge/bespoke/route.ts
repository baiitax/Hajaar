import {NextRequest,NextResponse} from 'next/server';
import {z} from 'zod';
import {resolveCommerceMode} from '@/lib/services/environment';
const schema=z.object({consultation:z.enum(['Lagos Atelier','Virtual consultation']),date:z.string().max(40),time:z.string().max(40),weaves:z.array(z.string().max(60)).max(8),silhouette:z.string().max(120),fabric:z.string().max(120),measurements:z.record(z.string(),z.number().min(0).max(300)).optional(),contact:z.string().min(5).max(100)});
export async function POST(req:NextRequest){
 try {
  const parsed=schema.safeParse(await req.json());
  if(!parsed.success)return NextResponse.json({ok:false,error:{code:'INVALID_INPUT',message:'Please review the consultation details.'}},{status:400});
  if(resolveCommerceMode(process.env)!=='mock')return NextResponse.json({ok:false,error:{code:'SERVICE_NOT_CONFIGURED',message:'Bespoke submissions are not configured. Please contact the atelier directly.'}},{status:503});
  return NextResponse.json({ok:true,data:{status:'simulated',mode:'mock',durable:false,message:'No enquiry was saved or sent.'}},{status:200});
 } catch {return NextResponse.json({ok:false,error:{code:'INVALID_JSON',message:'Invalid request.'}},{status:400})}
}
