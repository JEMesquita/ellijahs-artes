// GOOGLE_APPLICATION_CREDENTIALS=/caminho/service-account.json node scripts/set-admin-claim.mjs EMAIL
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
initializeApp({ credential: applicationDefault() });
const email = process.argv[2];
if (!email) throw new Error('Informe o e-mail: node scripts/set-admin-claim.mjs admin@exemplo.com');
const user = await getAuth().getUserByEmail(email);
await getAuth().setCustomUserClaims(user.uid, { admin: true });
console.log(`Claim admin concedida para ${email}. Faça logout/login para atualizar o token.`);
