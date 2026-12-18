import { NextResponse } from "next/server";
export async function POST(request:Request){
 try{
  const {resume,skills}=await request.json();
  if(typeof resume!=="string"||resume.trim().length<40)return NextResponse.json({error:"Please paste at least 40 characters of resume text."},{status:400});
  if(resume.length>18000)return NextResponse.json({error:"Resume text is too long. Keep it under 18,000 characters."},{status:400});
  const key=process.env.GEMINI_API_KEY;
  if(!key)return NextResponse.json({error:"Gemini is not configured. Add GEMINI_API_KEY to .env.local and restart the server."},{status:503});
  const model=process.env.GEMINI_MODEL||"gemini-2.5-flash";
  const prompt=`You are a practical university career coach. Analyse the resume text below for internship readiness. Return concise, useful Markdown with these sections: 1) Profile summary 2) Strongest skills 3) Missing or under-evidenced skills 4) Three specific resume improvements 5) Three suitable internship role types 6) A 30-day learning plan. Be constructive, do not invent experience, and distinguish evidence from assumptions. Student-listed skills: ${String(skills||"").slice(0,1000)}. Resume text:\n${resume}`;
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.35,maxOutputTokens:1400}}),cache:"no-store"});
  const data=await response.json();
  if(!response.ok)return NextResponse.json({error:data?.error?.message||"Gemini request failed."},{status:502});
  const analysis=data?.candidates?.[0]?.content?.parts?.map((p:{text?:string})=>p.text||"").join("\n");
  if(!analysis)return NextResponse.json({error:"The AI provider returned an empty response. Please try again."},{status:502});
  return NextResponse.json({analysis});
 }catch{return NextResponse.json({error:"Invalid request. Please try again."},{status:400});}
}
