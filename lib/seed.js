const products = [
 {id:'hummus',name:'Hummus',category:'Entradas',description:'Crema de garbanzo y tahini.',price:145,unit:'250 g',active:true,season:false},
 {id:'jocoque',name:'Jocoque',category:'Entradas',description:'Suave, fresco y cremoso.',price:160,unit:'250 g',active:true,season:false},
 {id:'kibbeh',name:'Kibbeh al horno',category:'Platos fuertes',description:'Trigo, especias y relleno tradicional.',price:540,unit:'4 porciones',active:true,season:true},
 {id:'parra',name:'Hojas de parra',category:'Platos fuertes',description:'Hojas rellenas de arroz y especias.',price:360,unit:'12 piezas',active:true,season:true},
 {id:'tabule',name:'Tabulé',category:'Acompañamientos',description:'Perejil, trigo y limón.',price:180,unit:'350 g',active:true,season:false},
 {id:'arroz',name:'Arroz con fideos',category:'Acompañamientos',description:'Arroz de estilo libanés.',price:160,unit:'4 porciones',active:true,season:true},
 {id:'baklava',name:'Baklava',category:'Dulces',description:'Capas crujientes y frutos secos.',price:290,unit:'6 piezas',active:true,season:true},
 {id:'maamoul',name:'Maamoul',category:'Dulces',description:'Galletas tradicionales rellenas.',price:240,unit:'6 piezas',active:true,season:true}
];
const demoGifts=[{id:'regalo-demo',name:'Caja de dulces libaneses',category:'Dulces',description:'Ejemplo de regalo. El menú de temporada se define antes de publicar.',price:320,unit:'1 caja',active:true,season:false,section:'gifts'}];
const dates = ["2026-12-22","2026-12-23","2026-12-24","2026-12-30","2026-12-31"];
module.exports={products,dates,demoGifts};
