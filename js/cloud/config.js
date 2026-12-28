// public web app settings; the data is protected by firestore.rules, not by hiding these
export const firebaseConfig={
 apiKey:'AIzaSyBg4FpHFKhEog8Ap0ohnFm5xndL8-icSJQ',
 authDomain:'papanetone.firebaseapp.com',
 projectId:'papanetone',
 storageBucket:'papanetone.firebasestorage.app',
 messagingSenderId:'911236505628',
 appId:'1:911236505628:web:d8b79d3d0d07fef7b57fd9'
};
export const SDK='https://www.gstatic.com/firebasejs/13.5.1/';
export const NEW_SITE='https://papanetone.web.app/';
// turn on only when the new site is ready: the old address then sends players and their data there
export const MOVE_TO_NEW_SITE=false;
