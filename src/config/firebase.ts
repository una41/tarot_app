import {initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBN-zh2HhjlDN8oTQnc52WVK6hZl9Ekucg',
  authDomain: 'numerology-tarot.firebaseapp.com',
  projectId: 'numerology-tarot',
  storageBucket: 'numerology-tarot.firebasestorage.app',
  messagingSenderId: '720489883043',
  appId: '1:720489883043:android:bd4814c457f5eb38f1a616',
};

const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);
