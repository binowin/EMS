
'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
    getAuth,
    onAuthStateChanged, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    User as FirebaseUser,
    updateProfile,
} from 'firebase/auth';
import type { User, UserRole } from '@/lib/types';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCGBlG2LiS0fAsDhW66MSieRkYWz29tyvE",
  authDomain: "lakyota-education.firebaseapp.com",
  projectId: "lakyota-education",
  storageBucket: "lakyota-education.firebasestorage.app",
  messagingSenderId: "393617873156",
  appId: "1:393617873156:web:b1ae7c8041762865a39851"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);


interface AuthContextType {
  user: User | null;
  role: UserRole;
  loading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('student');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        // NOTE: In a real app, the role would be stored in a database (like Firestore)
        // and retrieved here. For this mock, we'll store it in localStorage.
        const storedRole = localStorage.getItem('userRole') as UserRole | null;
        const userRole = storedRole || 'student';
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName,
          role: userRole
        });
        setRole(userRole);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const login = async (email: string, password: string, role: UserRole) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    if(userCredential.user) {
        localStorage.setItem('userRole', role);
        setRole(role);
    }
  };

  const register = async (email: string, password: string, name: string, role: UserRole) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    if(userCredential.user) {
        await updateProfile(userCredential.user, { displayName: name });
        localStorage.setItem('userRole', role);
        setUser({
            uid: userCredential.user.uid,
            email: userCredential.user.email,
            name: name,
            role: role
        });
        setRole(role);
    }
  };

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem('userRole');
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
