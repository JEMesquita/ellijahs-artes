// Execute com credenciais de service account apenas em ambiente seguro:
// GOOGLE_APPLICATION_CREDENTIALS=/caminho/service-account.json node scripts/seed-products.mjs
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
initializeApp({ credential: applicationDefault() });
const db = getFirestore();
const products = [
 { id:'p1', name:'Botton Pixel Art', category:'Bottons', price:12.90, tag:'Mais vendido', desc:'Botton personalizado com arte em pixel.', emoji:'🕹️', active:true },
 { id:'p2', name:'Quadro Pixel', category:'Pixel Arts', price:39.90, tag:'Feito à mão', desc:'Arte pixelada para decorar seu espaço.', emoji:'🌈', active:true },
 { id:'p3', name:'Mini pintura', category:'Pinturas', price:29.90, tag:'Exclusivo', desc:'Peça artística pintada à mão.', emoji:'🎨', active:true },
 { id:'p4', name:'Chaveiro personalizado', category:'Personalizados', price:16.90, tag:'Presente criativo', desc:'Um mimo feito especialmente para você.', emoji:'💙', active:true },
 { id:'p5', name:'Kit 3 bottons', category:'Bottons', price:29.90, tag:'Combo', desc:'Monte sua coleção com três modelos.', emoji:'⭐', active:true },
 { id:'p6', name:'Pixel Art sob encomenda', category:'Pixel Arts', price:49.90, tag:'Sob medida', desc:'Uma arte digital criada a partir da sua ideia.', emoji:'👾', active:true }
];
for (const product of products) { const {id,...data}=product; await db.collection('products').doc(id).set(data,{merge:true}); }
console.log(`${products.length} produtos cadastrados/atualizados.`);
