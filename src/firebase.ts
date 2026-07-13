import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBV1PLwViLt864CYrOlSMRLHcCt-0PmWPQ",
  authDomain: "peppy-result-gn50x.firebaseapp.com",
  projectId: "peppy-result-gn50x",
  storageBucket: "peppy-result-gn50x.firebasestorage.app",
  messagingSenderId: "622340472464",
  appId: "1:622340472464:web:aae27549442c8e59c92215"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, "ai-studio-adc68022-e9fd-41e9-a422-2e4cc35504d1");

export { app, auth, db };
