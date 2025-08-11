// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// PASTE THE CONFIGURATION YOU COPIED FROM THE FIREBASE CONSOLE HERE
const firebaseConfig = {
  "apiKey": "AIzaSyBVljtWasgOSzwp2_c7wndwwOCDP7Wd328",
  "authDomain": "lakyota-education.firebaseapp.com",
  "projectId": "lakyota-education",
  "storageBucket": "lakyota-education.appspot.com",
  "messagingSenderId": "393617873156",
  "appId": "1:393617873156:web:b1ae7c8041762865a39851"
};


// Initialize Firebase
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth = getAuth(app);

export { app, auth };
