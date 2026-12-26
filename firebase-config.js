<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyA9fLG79BfvWLGtM3irbdyE9G236c1rT8Q",
    authDomain: "pocketmate-cb86f.firebaseapp.com",
    projectId: "pocketmate-cb86f",
    storageBucket: "pocketmate-cb86f.firebasestorage.app",
    messagingSenderId: "985361993080",
    appId: "1:985361993080:web:f1f27daa5611e66ae44c8d",
    measurementId: "G-YWPFJY860R"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
