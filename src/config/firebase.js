// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6EsmCn_SaxnM-wJ5QXLuxU0LLaFJzOQg",
  authDomain: "project3-40f31.firebaseapp.com",
  projectId: "project3-40f31",
  storageBucket: "project3-40f31.firebasestorage.app",
  messagingSenderId: "311068158824",
  appId: "1:311068158824:web:011358fac82726fcf884dd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth()
const provider = new GoogleAuthProvider()

export {auth , provider}