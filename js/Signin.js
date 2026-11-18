/* Focus on google sign-in practice */

// 1. Load sdk library
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js';

// 2. Configure firebase (change to own db later)
const firebaseconfig = {
        apiKey: "AIzaSyCrm-yZTtIr0H7cEkc1Lb5dN5UKIGg4vpU",
        authDomain: "test2026-e771f.firebaseapp.com",
        projectId: "test2026-e771f",
        storageBucket: "test2026-e771f.firebasestorage.app",
        messagingSenderId: "503003148107",
        appId: "1:503003148107:web:ae9ede7100e9c3aa7082ce",
      };

// 3. Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();



// Click button to sign in
function googleSign(){
    // test event
    // console.log("Sign in button clicked");
    signInWithPopup(auth, provider)
    .then((result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    // The signed-in user info.
    const user = result.user;
    // IdP data available using getAdditionalUserInfo(result)
    // ...
  }).catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    // The email of the user's account used.
    const email = error.customData.email;
    // The AuthCredential type that was used.
    const credential = GoogleAuthProvider.credentialFromError(error);
    // ...
  });
}

let bE = document.getElementById('googlesignin');
bE.addEventListener('click', googleSign);