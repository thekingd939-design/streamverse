import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC7sP2cZQaIztt9KuDs1Hs9CB1t_joNiHM",
  authDomain: "streamverse-201118.firebaseapp.com",
  projectId: "streamverse-201118",
  storageBucket: "streamverse-201118.firebasestorage.app",
  messagingSenderId: "868298323770",
  appId: "1:868298323770:web:07db80cacc616075d04203"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();