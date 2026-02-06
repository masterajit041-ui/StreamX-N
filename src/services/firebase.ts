import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC-c-8PShFFmhvCyJ8kpZh3_DqM_pEkWNE",
  authDomain: "streamx-e1d6f.firebaseapp.com",
  projectId: "streamx-e1d6f",
  storageBucket: "streamx-e1d6f.firebasestorage.app",
  messagingSenderId: "567935721972",
  appId: "1:567935721972:web:ef9d106c8ada23881cd9a1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);