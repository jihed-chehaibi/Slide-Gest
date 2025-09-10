
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyC3sbMCoLcaGIwZyIvth2lZFCA_Yfy4fBM",
  authDomain: "slidegest.firebaseapp.com",
  projectId: "slidegest",
  storageBucket: "slidegest.firebasestorage.app",
  messagingSenderId: "631133207139",
  appId: "1:631133207139:web:74c542ba90960d5ac2d656",
  measurementId: "G-RSQVSDFFVK"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);