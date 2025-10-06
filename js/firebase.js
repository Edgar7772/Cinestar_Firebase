// Importar Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Tu configuración (usa la tuya)
const firebaseConfig = {
  apiKey: "AIzaSyBeORxIm5yJP4Ske3i5mGYZr4hUBP2OSMc",
  authDomain: "cines-js.firebaseapp.com",
  projectId: "cines-js",
  storageBucket: "cines-js.firebasestorage.app",
  messagingSenderId: "724961466737",
  appId: "1:724961466737:web:2c7ae03d9c9a1f96c0bed0",
  measurementId: "G-7CBW926RT4"
};

// Inicializar Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);