// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDrdOQepVKoLw7VFBfRKYWxaUx-1ov5N84",
  authDomain: "react-firebase-auth-5d422.firebaseapp.com",
  projectId: "react-firebase-auth-5d422",
  storageBucket: "react-firebase-auth-5d422.firebasestorage.app",
  messagingSenderId: "413716549359",
  appId: "1:413716549359:web:75a2e33803d63a1e53551a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
