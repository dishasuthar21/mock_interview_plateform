// Import the functions you need from the SDKs you need

import { initializeApp,getApp , getApps } from "firebase/app";
import { getAuth } from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyD4jLqdNcZTPcNhbQu-zpMYam2jC_4cWfo",
    authDomain: "prepwise-ba0c9.firebaseapp.com",
    projectId: "prepwise-ba0c9",
    storageBucket: "prepwise-ba0c9.firebasestorage.app",
    messagingSenderId: "609980066983",
    appId: "1:609980066983:web:8ae228007db15f93b3ff82",
    measurementId: "G-F1YB747YQX"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);