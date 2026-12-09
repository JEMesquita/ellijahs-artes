# ELLIJAH’s artes

Loja virtual de pixel arts, bottons, pinturas e produtos personalizados. Frontend React + Vite, Firebase (Hosting, Firestore, Authentication, Storage e Cloud Functions) e integração preparada com Mercado Pago Checkout Pro.

## Requisitos
- Node.js 20+
- Firebase CLI: `npm install -g firebase-tools`
- Projeto Firebase com Firestore, Authentication (E-mail/senha), Storage, Hosting e Functions habilitados.

## Configuração
1. Crie um app Web no Firebase Console.
2. Copie `client/.env.example` para `client/.env.local` e preencha as variáveis públicas do app Firebase.
3. Copie `.firebaserc.example` para `.firebaserc` e informe o Project ID.
4. Instale as dependências:
   ```bash
   cd client && npm install
   cd ../functions && npm install
   cd ..
   ```
5. Configure o segredo do Mercado Pago: `firebase functions:secrets:set MP_ACCESS_TOKEN`.
6. Publique: `cd client && npm run build && cd .. && firebase deploy`.

## Segurança
- Nunca faça commit de arquivos de service account, tokens privados ou `.env.local`.
- As regras de Firestore e Storage restringem operações administrativas a usuários com custom claim `admin: true`.
- O webhook de pagamento ainda requer validação de assinatura, associação pagamento-pedido e atualização idempotente de status antes de uso comercial.
- PIX e cartão dependem dos meios habilitados na conta Mercado Pago.
- Cloud Functions pode exigir plano Firebase Blaze e faturamento habilitado.

## Scripts administrativos
- `scripts/seed-products.mjs`: cadastra produtos de demonstração no Firestore.
- `scripts/set-admin-claim.mjs EMAIL`: atribui custom claim administrativa usando credencial de serviço fora do repositório.

## Estrutura
- `client/`: aplicação React.
- `functions/`: API e integração Mercado Pago.
- `firestore.rules`, `storage.rules`: regras de segurança.
- `firebase.json`: configuração de Hosting, Firestore, Storage e Functions.

© 2026 ELLIJAH’s artes. Desenvolvido por João.mesquita.com.br.
