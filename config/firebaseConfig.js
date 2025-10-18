// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "workspace-804db.firebaseapp.com",
  projectId: "workspace-804db",
  storageBucket: "workspace-804db.firebasestorage.app",
  messagingSenderId: "499718338153",
  appId: "1:499718338153:web:0e564611b198f0434914f8",
  measurementId: "G-DZ6EPRDP09"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app)
