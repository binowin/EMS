// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCGBlG2LiS0fAsDhW66MSieRkYWz29tyvE",
  authDomain: "lakyota-education.firebaseapp.com",
  projectId: "lakyota-education",
  storageBucket: "lakyota-education.firebasestorage.app",
  messagingSenderId: "393617873156",
  appId: "1:393617873156:web:8079c0e8da5f2daea39851"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
