'use strict';
const {demo}=require('./store');
async function order(o, send=fetch, env=process.env){
  if(demo()||env.DEMO_CATALOG!=='0'||(env.VERCEL_ENV&&env.VERCEL_ENV!=='production'))return false;
  const {RESEND_API_KEY,ORDER_EMAIL_FROM,ORDER_EMAIL_TO,ORDER_ADMIN_URL}=env;
  if(!RESEND_API_KEY||!ORDER_EMAIL_FROM||!ORDER_EMAIL_TO)return false;
  const folio=o.id.slice(0,8).toUpperCase();
  const text=['Hola, Mariana. Llegó una nueva solicitud a Zubea.',`Folio: ${folio}`,`Fecha solicitada: ${o.date}`,`Modalidad: ${o.delivery==='Delivery'?'Envío':'Pickup'}`,`Total estimado: $${o.total} MXN`,'Revísala y confírmala desde el panel.',ORDER_ADMIN_URL||''].filter(Boolean).join('\n');
  const res=await send('https://api.resend.com/emails',{
    method:'POST',signal:AbortSignal.timeout(3500),
    headers:{Authorization:`Bearer ${RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':`zubea-order/${o.id}`},
    body:JSON.stringify({from:ORDER_EMAIL_FROM,to:[ORDER_EMAIL_TO],subject:`Zubea · Nuevo pedido ${folio}`,text})
  });
  if(!res.ok)throw Error('Email provider did not accept the notification.');
  return true;
}
module.exports={order};
