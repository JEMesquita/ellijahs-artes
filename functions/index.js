import { onRequest } from 'firebase-functions/v2/https';
import { defineSecret, defineString } from 'firebase-functions/params';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { MercadoPagoConfig, Preference, Payment } from 'mercadopago';
import express from 'express';
import cors from 'cors';

initializeApp();
const db = getFirestore();
const MP_ACCESS_TOKEN = defineSecret('MP_ACCESS_TOKEN');
const PUBLIC_SITE_URL = defineString('PUBLIC_SITE_URL', { default: 'https://SEU-PROJETO.web.app' });
const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));

app.post('/api/payments/preference', async (req, res) => {
  try {
    const items = req.body?.items;
    if (!Array.isArray(items) || !items.length || items.length > 30) return res.status(400).json({ error: 'Carrinho inválido.' });
    const safeItems = [];
    for (const item of items) {
      const snap = await db.collection('products').doc(String(item.id)).get();
      if (!snap.exists || snap.data().active !== true) return res.status(400).json({ error: 'Produto indisponível.' });
      const product = snap.data();
      const quantity = Math.max(1, Math.min(20, Number(item.quantity) || 1));
      safeItems.push({ id: snap.id, title: String(product.name).slice(0, 120), quantity, unit_price: Number(product.price), currency_id: 'BRL' });
    }
    const client = new MercadoPagoConfig({ accessToken: MP_ACCESS_TOKEN.value() });
    const result = await new Preference(client).create({ body: {
      items: safeItems,
      back_urls: { success: `${PUBLIC_SITE_URL.value()}/?payment=success`, failure: `${PUBLIC_SITE_URL.value()}/?payment=failure`, pending: `${PUBLIC_SITE_URL.value()}/?payment=pending` },
      auto_return: 'approved',
      notification_url: `${PUBLIC_SITE_URL.value()}/api/payments/webhook`
    }});
    return res.json({ id: result.id, init_point: result.init_point, sandbox_init_point: result.sandbox_init_point });
  } catch (error) { console.error(error); return res.status(500).json({ error: 'Não foi possível iniciar o pagamento.' }); }
});

app.post('/api/payments/webhook', async (req, res) => {
  // TODO produção: validar assinatura x-signature, vincular pagamento a pedido e atualizar status idempotentemente.
  try {
    const type = req.query.type || req.body?.type;
    const paymentId = req.query['data.id'] || req.body?.data?.id;
    if (type === 'payment' && paymentId) {
      const client = new MercadoPagoConfig({ accessToken: MP_ACCESS_TOKEN.value() });
      const payment = await new Payment(client).get({ id: paymentId });
      await db.collection('paymentEvents').add({ paymentId: String(paymentId), status: payment.status || 'unknown', receivedAt: FieldValue.serverTimestamp() });
    }
    return res.sendStatus(200);
  } catch (e) { console.error('Webhook validation:', e); return res.sendStatus(500); }
});
export const api = onRequest({ region: 'southamerica-east1', secrets: [MP_ACCESS_TOKEN], cors: true }, app);
