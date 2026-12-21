import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyChJaREno2dGhpI9ezMln_AYraiMRezOp0",
  authDomain: "trip-org-81737.firebaseapp.com",
  projectId: "trip-org-81737",
  storageBucket: "trip-org-81737.firebasestorage.app",
  messagingSenderId: "248249684904",
  appId: "1:248249684904:web:3a6266fb8358f2145c839d",
  measurementId: "G-9TQ8PSX2Q0"
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(firebaseApp)

export const analytics = isSupported()
  .then((supported) => supported ? getAnalytics(firebaseApp) : null)
  .catch((error) => {
    console.error('Firebase Analytics could not be initialized:', error)
    return null
  })
