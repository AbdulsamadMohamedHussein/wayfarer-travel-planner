import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBOnDWna6M8GW2gDMqD-5PL32MDBg5iy9U",
  authDomain: "nairobi-budget-app.firebaseapp.com",
  projectId: "nairobi-budget-app",
  storageBucket: "nairobi-budget-app.firebasestorage.app",
  messagingSenderId: "672321012236",
  appId: "1:672321012236:web:90eede4e56dddfe612e429",
  measurementId: "G-W6621KF8GY"
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(firebaseApp)

export const analytics = isSupported()
  .then((supported) => supported ? getAnalytics(firebaseApp) : null)
  .catch((error) => {
    console.error('Firebase Analytics could not be initialized:', error)
    return null
  })
