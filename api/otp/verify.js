const crypto=require("crypto");
const ALLOWED_ORIGIN="https://odrs-booking-page.vercel.app";
function reply(res,status,data){res.setHeader("Access-Control-Allow-Origin",ALLOWED_ORIGIN);res.setHeader("Access-Control-Allow-Methods","POST, OPTIONS");res.setHeader("Access-Control-Allow-Headers","Content-Type");return res.status(status).json(data);}
function makeToken(phone){const payload=Buffer.from(JSON.stringify({phone,exp:Date.now()+30*60*1000})).toString("base64url");const sig=crypto.createHmac("sha256",process.env.ODRS_OTP_SECRET).update(payload).digest("base64url");return payload+"."+sig;}
module.exports=async function handler(req,res){
 if(req.method==="OPTIONS")return res.status(204).setHeader("Access-Control-Allow-Origin",ALLOWED_ORIGIN).setHeader("Access-Control-Allow-Headers","Content-Type").end();
 if(req.method!=="POST")return reply(res,405,{error:"Method not allowed"});
 const {TWILIO_API_KEY_SID:sid,TWILIO_API_KEY_SECRET:auth,TWILIO_VERIFY_SERVICE_SID:service,ODRS_OTP_SECRET:secret}=process.env;
 if(!sid||!auth||!service||!secret)return reply(res,503,{error:"SMS verification is not configured. Please contact ODRS."});
 const phone=String(req.body?.phone||""),code=String(req.body?.code||"");
 if(!/^[0-9]{10}$/.test(phone)||!/^[0-9]{6}$/.test(code))return reply(res,400,{error:"Enter a valid phone number and 6-digit OTP."});
 try{
  const body=new URLSearchParams({To:"+91"+phone,Code:code});
  const response=await fetch("https://verify.twilio.com/v2/Services/"+encodeURIComponent(service)+"/VerificationCheck",{method:"POST",headers:{Authorization:"Basic "+Buffer.from(sid+":"+auth).toString("base64"),"Content-Type":"application/x-www-form-urlencoded"},body});
  const data=await response.json();if(!response.ok||data.status!=="approved")return reply(res,400,{error:"Incorrect or expired OTP. Please try again."});
  return reply(res,200,{success:true,token:makeToken(phone)});
 }catch(e){console.error(e);return reply(res,500,{error:"Could not verify OTP. Please try again."});}
};