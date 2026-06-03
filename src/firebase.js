// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCjw_xJddnVWU3P0CAIQzAP0XF5K4c7iBY",
  authDomain: "pata-pesa-fd3c8.firebaseapp.com",
  projectId: "pata-pesa-fd3c8",
  storageBucket: "pata-pesa-fd3c8.firebasestorage.app",
  messagingSenderId: "310156899623",
  appId: "1:310156899623:web:cff695dadc1b0072b4e502",
  measurementId: "G-8BG949BD81"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);