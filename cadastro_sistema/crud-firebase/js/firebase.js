const firebaseConfig = {
  apiKey: "AIzaSyBX64bFxICssoZvihQ3F6O_iVNqkpUJOOk",
  authDomain: "jqueryprojeto.firebaseapp.com",
  databaseURL: "https://jqueryprojeto-default-rtdb.firebaseio.com",
  projectId: "jqueryprojeto",
  storageBucket: "jqueryprojeto.firebasestorage.app",
  messagingSenderId: "840474254109",
  appId: "1:840474254109:web:54da50e29a3afc2811dff4",
  measurementId: "G-D1KJFK4PYL"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();