// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9bMT-w5WKX67h1P3_oYDuIsnc7tCTVgI",
  authDomain: "nextjsproject-4a969.firebaseapp.com",
  projectId: "nextjsproject-4a969",
  storageBucket: "nextjsproject-4a969.firebasestorage.app",
  messagingSenderId: "1001656229466",
  appId: "1:1001656229466:web:8766a9980c3d3db99a4263"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);