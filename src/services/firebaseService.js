import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, getDoc, addDoc, getDocs, query, orderBy, where } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// --- User Profiles ---

export const getUserProfile = async (uid) => {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

export const createUserProfile = async (uid, data) => {
  const docRef = doc(db, "users", uid);
  await setDoc(docRef, {
    ...data,
    createdAt: new Date(),
  });
  return { id: uid, ...data };
};

// --- Mood Logs ---

export const saveMoodLog = async (logData) => {
  const user = auth.currentUser;
  if (!user) throw new Error("Must be logged in to save logs");

  try {
    const newEntry = {
      ...logData,
      userId: user.uid,
      timestamp: new Date()
    };
    
    const docRef = await addDoc(collection(db, "moodLogs"), newEntry);
    console.log("Saved to Firestore with ID: ", docRef.id);
    
    return { ...newEntry, id: docRef.id };
  } catch (e) {
    console.error("Error adding document: ", e);
    throw e;
  }
};

export const getMoodLogs = async () => {
  const user = auth.currentUser;
  if (!user) return [];

  try {
    const q = query(
      collection(db, "moodLogs"), 
      where("userId", "==", user.uid),
      orderBy("timestamp", "desc")
    );
    const querySnapshot = await getDocs(q);
    
    const logs = [];
    querySnapshot.forEach((doc) => {
      logs.push({ id: doc.id, ...doc.data() });
    });
    
    return logs;
  } catch (e) {
    console.error("Error fetching documents: ", e);
    return [];
  }
};

// --- User Stats ---

export const getUserStats = async () => {
  const logs = await getMoodLogs();
  if (logs.length === 0) {
    return { currentStreak: 0, mostFrequentEmotion: 'None' };
  }
  
  // Calculate most frequent emotion
  const emotionCounts = {};
  logs.forEach(log => {
    if (log.emotion) {
      emotionCounts[log.emotion] = (emotionCounts[log.emotion] || 0) + 1;
    }
  });
  
  let mostFrequentEmotion = 'None';
  let maxCount = 0;
  for (const [emotion, count] of Object.entries(emotionCounts)) {
    if (count > maxCount) {
      mostFrequentEmotion = emotion;
      maxCount = count;
    }
  }

  // Simple streak logic: if they have logs, streak is at least 1
  // (A real app would do robust date comparison here)
  let currentStreak = logs.length > 0 ? 1 : 0;

  return { currentStreak, mostFrequentEmotion };
};