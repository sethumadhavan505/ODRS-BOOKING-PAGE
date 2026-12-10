const crypto=require("crypto");
const ALLOWED_ORIGIN="https://odrs-booking-page.vercel.app";
function reply(res,status,data){res.setHeader("Access-Control-Allow-Origin",ALLOWED_ORIGIN);res.setHeader("Access-Control-Allow-Methods","POST, OPTIONS");res.setHeader("Access-Control-Allow-Headers","Content-Type");return res.status(status).json(data);}
function valid(token,phone){try{const [payload,sig]=String(token||"").split(".");if(!payload||!sig||!process.env.ODRS_OTP_SECRET)return false;const expected=crypto.createHmac("sha256",process.env.ODRS_OTP_SECRET).update(payload).digest();const actual=Buffer.from(sig,"base64url");if(actual.length!==expected.length||!crypto.timingSafeEqual(actual,expected))return false;const data=JSON.parse(Buffer.from(payload,"base64url").toString());return data.phone===phone&&data.exp>Date.now();}catch(_){return false;}}
module.exports=async function handler(req,res){
 if(req.method==="OPTIONS")return res.status(204).setHeader("Access-Control-Allow-Origin",ALLOWED_ORIGIN).setHeader("Access-Control-Allow-Headers","Content-Type").end();
 if(req.method!=="POST")return reply(res,405,{error:"Method not allowed"});
 const phone=String(req.body?.phone||"");
 return valid(req.body?.token,phone)?reply(res,200,{valid:true}):reply(res,401,{valid:false,error:"Phone verification required."});
};