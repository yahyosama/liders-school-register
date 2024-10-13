import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getMessaging } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyASRjHy4Rhy_vgn_54IWysUiykWXa7MIA4",
  authDomain: "liders-school.firebaseapp.com",
  projectId: "liders-school",
  storageBucket: "liders-school.appspot.com",
  messagingSenderId: "754193760409",
  appId: "1:754193760409:web:3daee3b0091670c8b1b808",
  measurementId: "G-H44Y3TSJWW"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const messaging = getMessaging(app);

export { db, auth, messaging };
