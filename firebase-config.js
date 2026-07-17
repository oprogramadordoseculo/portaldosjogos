import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, get, update, onValue, remove, push } 
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyASKYxCMF3P_ByCy0MId22M2ciUFx6lYc8",
  authDomain: "portaldosjogosweb.firebaseapp.com",
  projectId: "portaldosjogosweb",
  storageBucket: "portaldosjogosweb.firebasestorage.app",
  messagingSenderId: "963834935875",
  appId: "1:963834935875:web:ab4093d9cf64804d0672f6"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export { ref, set, get, update, onValue, remove, push };
