// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB80cn31MqzUnBqRpoveNrDIzwTOTMSVtA",
  authDomain: "hirebot-ai.firebaseapp.com",
  projectId: "hirebot-ai",
  storageBucket: "hirebot-ai.firebasestorage.app",
  messagingSenderId: "714791939870",
  appId: "1:714791939870:web:5ca3ead929664eef3ca30f",
  measurementId: "G-52VT70LZME"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
