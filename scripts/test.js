const {test}=require('node:test'),assert=require('node:assert/strict');const r=require('../lib/rules'),a=require('../lib/auth'),{products}=require('../lib/seed');const date='2099-12-24',c={products,dates:[date]},b={name:'Prueba',phone:'5512345678',date,delivery:'Collect',consent:true,allergies:'No',items:[{id:'hummus',qty:2}]};test('precios se calculan en servidor',()=>assert.equal(r.buildOrder({...b,items:[{id:'hummus',qty:2,price:1}]},c).total,290));test('paquete por categorías',()=>{assert.equal(r.buildOrder({...b,items:[{type:'package',ids:['hummus','kibbeh','tabule','baklava'],qty:1}]},c).total,1155);assert.throws(()=>r.buildOrder({...b,items:[{type:'package',ids:['hummus','hummus','tabule','baklava'],qty:1}]},c));});test('rechaza datos inválidos',()=>{assert.throws(()=>r.buildOrder({...b,consent:false},c));assert.throws(()=>r.buildOrder({...b,date:'2020-01-01'},c));assert.throws(()=>r.buildOrder({...b,items:[{id:'hummus',qty:-1}]},c));});test('autenticación y cookie firmada',()=>{process.env.SESSION_SECRET='a'.repeat(64);process.env.ADMIN_EMAIL='admin@example.test';process.env.ADMIN_PASSWORD_HASH=a.hash('secure-test-password');assert.equal(a.verify('admin@example.test','secure-test-password'),true);assert.equal(a.verify('admin@example.test','wrong'),false);assert.equal(a.authorized({headers:{cookie:a.cookie(a.issue())}}),true);assert.equal(a.authorized({headers:{cookie:'ca_session=fake.fake'}}),false);});

const {order:notifyOrder}=require('../lib/notify');
test('delivery fee is server-owned and allergies stay on the order',()=>{
 const delivered=r.buildOrder({...b,delivery:'Delivery',address:'Sample address',shipping:1,allergies:' ajonjolí '},c);
 assert.equal(delivered.subtotal,290);assert.equal(delivered.shipping,200);assert.equal(delivered.total,490);assert.equal(delivered.allergies,'ajonjolí');
 assert.equal(r.buildOrder(b,c).shipping,0);
 assert.throws(()=>r.buildOrder({...b,delivery:'Delivery'},c));
});
test('section and seasonal visibility are backwards-compatible',()=>{
 assert.equal(r.sectionOf(products.find(p=>p.id==='hummus')),'regular');
 assert.equal(r.sectionOf(products.find(p=>p.id==='kibbeh')),'holiday');
 const p={...products[0],section:'gifts',startsOn:'2099-12-02',endsOn:'2099-12-31'};
 assert.equal(r.available(p,'2099-12-01'),false);assert.equal(r.available(p,'2099-12-02'),true);assert.equal(r.available(p,'2099-12-31'),true);assert.equal(r.available(p,'2100-01-01'),false);
 assert.throws(()=>r.product({...p,startsOn:'2099-12-25',endsOn:'2099-12-24'}));
 assert.throws(()=>r.product({...p,photo:'data:image/webp;base64,abcd'}));
});
test('mail is restricted to production and omits private customer details',async()=>{
 const o={...r.buildOrder({...b,allergies:'private note'},c),id:'12345678-1234-1234-1234-123456789012'};
 const env={RESEND_API_KEY:'test-key',ORDER_EMAIL_FROM:'Zubea <send@example.test>',ORDER_EMAIL_TO:'receive@example.test',DEMO_CATALOG:'0',VERCEL_ENV:'production',ORDER_ADMIN_URL:'https://example.test/admin'};
 let calls=0;
 const mock=async(url,req)=>{calls++;const body=JSON.parse(req.body);assert.equal(url,'https://api.resend.com/emails');assert.deepEqual(body.to,['receive@example.test']);assert.equal(req.headers['Idempotency-Key'],'zubea-order/'+o.id);assert.match(body.text,/12345678/);assert.doesNotMatch(body.text,/private note|5512345678|Prueba/);return {ok:true};};
 assert.equal(await notifyOrder(o,mock,{...env,VERCEL_ENV:'preview'}),false);
 assert.equal(await notifyOrder(o,mock,{...env,DEMO_CATALOG:'1'}),false);
 assert.equal(await notifyOrder(o,mock,env),true);assert.equal(calls,1);
});

const menu=require('../data/catalog-zubea.json');
test('published source menu has distinct variants and fixed package prices',()=>{
 const regular=menu.filter(p=>p.section==='regular'),holiday=menu.filter(p=>p.section==='holiday');
 assert.equal(new Set(regular.map(p=>p.family)).size,31);assert.equal(regular.length,38);
 assert.equal(holiday.length,12);assert.equal(new Set(holiday.map(p=>p.family)).size,4);
 assert.equal(menu.filter(p=>p.section==='gifts'||p.alsoGifts).length,5);
 assert.equal(new Set(menu.map(p=>p.id)).size,menu.length);
 const cReal={products:menu,dates:[date]};
 const packageOrder=r.buildOrder({...b,delivery:'Delivery',address:'Sample',items:[{id:'menu-keppe-labniye-18',qty:1,price:1}]},cReal);
 assert.equal(packageOrder.total,3980);assert.match(packageOrder.items[0].details,/36 bolas/);
 assert.throws(()=>r.buildOrder({...b,items:[{id:'canasta-navidad',qty:1}]},cReal),/WhatsApp/);
});

test('delivery calendar advances by two CDMX calendar days and excludes blocked dates',()=>{
 const s={leadDays:2,windowDays:3,shippingFee:200,blocked:[]};
 assert.deepEqual(r.deliveryDates(s,'2026-12-07'),['2026-12-09','2026-12-10','2026-12-11']);
 assert.deepEqual(r.deliveryDates(s,'2026-12-08'),['2026-12-10','2026-12-11','2026-12-12']);
 assert.deepEqual(r.deliveryDates({...s,blocked:['2026-12-10']},'2026-12-08'),['2026-12-11','2026-12-12']);
 assert.equal(r.deliveryDates(s,'2026-12-30')[0],'2027-01-01');
 const real={products:menu,dates:r.deliveryDates(s,'2099-12-21'),schedule:{...s,shippingFee:250}};
 assert.throws(()=>r.buildOrder({...b,date:'2099-12-22',items:[{id:'tabule-media',qty:1}]},real));
 assert.equal(r.buildOrder({...b,delivery:'Delivery',address:'Sample',items:[{id:'tabule-media',qty:1}]},real).total,440);
});

test('requiere una respuesta sobre alergias en cada pedido',()=>{
 for(const allergies of [undefined,'','   ',{},false])assert.throws(()=>r.buildOrder({...b,allergies},c),/indica tu alergia/);
 assert.equal(r.buildOrder({...b,allergies:' No '},c).allergies,'No');
 assert.equal(r.buildOrder({...b,allergies:' Ajonjolí '},c).allergies,'Ajonjolí');
});
