const crypto=require('node:crypto');const {demo}=require('./store');
function secret(){const s=process.env.SESSION_SECRET||(demo()?'local-demo-only-not-for-production-1234567890':null);if(!s||s.length<32)throw Error('SESSION_SECRET inválido');return s;}
function hash(password,salt=crypto.randomBytes(16).toString('hex')){return `scrypt:${salt}:${crypto.scryptSync(password,salt,64).toString('hex')}`;}
function equal(a,b){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&crypto.timingSafeEqual(x,y);}
function verify(email,password){const user=process.env.ADMIN_EMAIL||(demo()?'demo@comidaarabe.test':'');const h=process.env.ADMIN_PASSWORD_HASH||(demo()?hash('DemoLocal2026!','demo-salt-only'):'');if(!user||!h)return false;const [alg,salt]=h.split(':');if(alg!=='scrypt'||!salt)return false;const match=equal(hash(password,salt),h);return match&&equal(email.toLowerCase(),user.toLowerCase());}
function sign(s){return crypto.createHmac('sha256',secret()).update(s).digest('base64url');}
function issue(){const p=Buffer.from(JSON.stringify({exp:Date.now()+8*3600*1000,nonce:crypto.randomBytes(18).toString('hex')})).toString('base64url');return `${p}.${sign(p)}`;}
function authorized(req){try{const c=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('ca_session='));if(!c)return false;const [p,s]=c.slice(11).split('.');if(!p||!s||!equal(sign(p),s))return false;return JSON.parse(Buffer.from(p,'base64url')).exp>Date.now();}catch{return false;}}
function cookie(token,max=28800){return `ca_session=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${max}${demo()?'':'; Secure'}`;}
module.exports={hash,verify,issue,authorized,cookie};
