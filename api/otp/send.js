const https = require("https");
const ALLOWED_ORIGIN = "https://odrs-booking-page.vercel.app";
function reply(res,status,data){res.setHeader("Access-Control-Allow-Origin",ALLOWED_ORIGIN);res.setHeader("Access-Control-Allow-Methods","POST, OPTIONS");res.setHeader("Access-Control-Allow-Headers","Content-Type");return res.status(status).json(data);}
module.exports = async function handler(req,res){
 if(req.method==="OPTIONS")return res.status(204).setHeader("Access-Control-Allow-Origin",ALLOWED_ORIGIN).setHeader("Access-Control-Allow-Headers","Content-Type").end();
 if(req.method!=="POST")return reply(res,405,{error:"Method not allowed"});
 const {TWILIO_API_KEY_SID:sid,TWILIO_API_KEY_SECRET:auth,TWILIO_VERIFY_SERVICE_SID:service}=process.env;
 if(!sid||!auth||!service)return reply(res,503,{error:"SMS service is not configured. Please contact ODRS."});
 const phone=String(req.body?.phone||"");
 if(!/^[0-9]{10}$/.test(phone))return reply(res,400,{error:"Enter a valid 10-digit Indian mobile number."});
 try{
  const body=new URLSearchParams({To:"+91"+phone,Channel:"sms"});
  const response=await fetch("https://verify.twilio.com/v2/Services/"+encodeURIComponent(service)+"/Verifications",{method:"POST",headers:{Authorization:"Basic "+Buffer.from(sid+":"+auth).toString("base64"),"Content-Type":"application/x-www-form-urlencoded"},body});
  const data=await response.json();if(!response.ok) return reply(res,response.status===429?429:502,{error:data.message||"Unable to send OTP. Try again later."});
  return reply(res,200,{success:true,status:data.status});
 }catch(e){console.error(e);return reply(res,500,{error:"Unable to send OTP right now."});}
};