import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// analytics is optional in React projects

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-94687.firebaseapp.com",
  projectId: "interviewiq-94687",
  storageBucket: "interviewiq-94687.appspot.com",
  messagingSenderId: "201157680214",
  appId: "1:201157680214:web:518802b494430bd831eff7",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();