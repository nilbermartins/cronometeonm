// Firebase via CDN (para funcionar no GitHub Pages)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// Sua configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDKbs3IQ_a1hk290ckOSq5gUS4E0TzJKsE",
  authDomain: "projetocronometro.firebaseapp.com",
  databaseURL: "https://projetocronometro-default-rtdb.firebaseio.com",
  projectId: "projetocronometro",
  storageBucket: "projetocronometro.firebasestorage.app",
  messagingSenderId: "1018384783788",
  appId: "1:1018384783788:web:537e1380c95fc85b34c209",
  measurementId: "G-ST27S3WN9Y"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar database e referência
export const db = getDatabase(app);
export const timerRef = ref(db, "timer");
