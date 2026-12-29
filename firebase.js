import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    onSnapshot
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase configuration
apiKey: "AIzaSyA2K68lMKqr6rJ3tM87xTZAZVR_jBOVZbc",
  authDomain: "test-tb-782f3.firebaseapp.com",
  databaseURL: "https://test-tb-782f3-default-rtdb.firebaseio.com",
  projectId: "test-tb-782f3",
  storageBucket: "test-tb-782f3.firebasestorage.app",
  messagingSenderId: "778256075999",
  appId: "1:778256075999:web:e886c3a02772e607b3ed6a",
  measurementId: "G-6TRJHSFF3L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Collection reference
const jobsCollection = collection(db, "jobs");

// Get all jobs
export async function getJobs() {
    const snapshot = await getDocs(jobsCollection);

    return snapshot.docs.map(document => ({
        id: document.id,
        ...document.data()
    }));
}

// Add a new job
export async function addJob(job) {
    const result = await addDoc(jobsCollection, job);
    return result.id;
}

// Listen for live job updates
export function listenToJobs(callback) {
    return onSnapshot(jobsCollection, snapshot => {
        const jobs = snapshot.docs.map(document => ({
            id: document.id,
            ...document.data()
        }));

        callback(jobs);
    });
}

// Export database
export { db };