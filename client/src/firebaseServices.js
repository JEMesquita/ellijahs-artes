import { collection, addDoc, serverTimestamp, onSnapshot, query, where, orderBy } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { db, auth, storage } from './firebase';

export async function createOrder(data) {
  if (!db) throw new Error('Firebase não configurado.');
  const doc = await addDoc(collection(db, 'orders'), { ...data, status: 'recebida', createdAt: serverTimestamp() });
  return doc.id;
}
export function watchActiveProducts(callback, onError) {
  if (!db) return () => {};
  const q = query(collection(db, 'products'), where('active', '==', true), orderBy('name'));
  return onSnapshot(q, snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))), onError);
}
export async function adminLogin(email, password) {
  if (!auth) throw new Error('Firebase Auth não configurado.');
  return signInWithEmailAndPassword(auth, email, password);
}
export async function adminLogout() { if (auth) await signOut(auth); }
export async function uploadProductImage(file) {
  if (!storage) throw new Error('Firebase Storage não configurado.');
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
  const fileRef = ref(storage, `products/${safeName}`);
  await uploadBytes(fileRef, file, { contentType: file.type });
  return getDownloadURL(fileRef);
}
