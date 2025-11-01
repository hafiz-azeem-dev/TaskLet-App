import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBVhV88eXpO1xlicq9SSXWqaMYQYEvgdg8",
  authDomain: "tasklet-8b452.firebaseapp.com",
  projectId: "tasklet-8b452",
  storageBucket: "tasklet-8b452.firebasestorage.app",
  messagingSenderId: "369069615299",
  appId: "1:369069615299:web:31703091161fd1e12a9a76",
  measurementId: "G-2KQEDQLB6F"
};

let app: FirebaseApp;
let db: Firestore;

if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

db = getFirestore(app);

export { app, db };

// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyBVhV88eXpO1xlicq9SSXWqaMYQYEvgdg8",
//   authDomain: "tasklet-8b452.firebaseapp.com",
//   projectId: "tasklet-8b452",
//   storageBucket: "tasklet-8b452.firebasestorage.app",
//   messagingSenderId: "369069615299",
//   appId: "1:369069615299:web:31703091161fd1e12a9a76",
//   measurementId: "G-2KQEDQLB6F"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);