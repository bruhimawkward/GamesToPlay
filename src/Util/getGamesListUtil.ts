// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getFirestore, doc, collection, setDoc, updateDoc, getDocs } from 'firebase/firestore'
import { id } from 'vuetify/locale'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyDxOVwxQPpiY1nldRGORE5iUP1DV_Wct74',
  authDomain: 'gametoplay-addfb.firebaseapp.com',
  projectId: 'gametoplay-addfb',
  storageBucket: 'gametoplay-addfb.firebasestorage.app',
  messagingSenderId: '1032347248524',
  appId: '1:1032347248524:web:f1b18b8a5ebdc82b2818a9',
  measurementId: 'G-TBXW2V40KS',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

const db = getFirestore(app)

const getGameList = async () => {
  const docRef = collection(db, 'Lamar Game List')
  const docSnap = await getDocs(docRef)

  const data = docSnap.docs.map((doc) => {
    return { ...doc.data(), startDate: doc.data().startDate.toDate(), id: doc.id }
  })

  return data
}

export { getGameList }
