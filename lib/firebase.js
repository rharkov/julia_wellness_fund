// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDMcE-9rvDTy80_JsDKcbPosdQXK4Yv9F0",
  authDomain: "julia-portfolio-760be.firebaseapp.com",
  projectId: "julia-portfolio-760be",
  storageBucket: "julia-portfolio-760be.firebasestorage.app",
  messagingSenderId: "303551444994",
  appId: "1:303551444994:web:9c7e474819bf8723b24f1b",
  measurementId: "G-1P42FYZZDC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };