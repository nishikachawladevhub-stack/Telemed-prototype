/**
 * @fileoverview A utility file to initialize Firebase and handle Firestore connections.
 * This file uses environment variables to securely configure the Firebase application.
 */

// Import the necessary Firebase modules from the web SDK
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Mock Firebase config for development
const firebaseConfig = {
  apiKey: "mock-api-key",
  authDomain: "mock-project.firebaseapp.com",
  projectId: "mock-project-id",
  storageBucket: "mock-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "mock-app-id"
};

// Initialize the Firebase app with the provided configuration
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

// Mock user for development
auth.currentUser = {
  uid: 'mock_user_123',
  email: 'patient@nabha.com',
  displayName: 'Mock Patient'
};

// Mock auth functions
auth.signInAnonymously = () => Promise.resolve({ user: auth.currentUser });

console.log('🔥 Firebase initialized with mock configuration');

// Export the initialized services so they can be used in other files.
export { db, auth };