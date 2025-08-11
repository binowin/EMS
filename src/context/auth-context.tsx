
'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { 
    onAuthStateChanged, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    User as FirebaseUser,
    updateProfile,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import type { User, UserRole } from '@/lib/types';


interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  loading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        // When auth state changes, get role from localStorage
        const storedRole = localStorage.getItem('userRole') as UserRole | null;
        const userRole = storedRole || 'student'; // Default to student if not found

        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName,
          role: userRole,
        });
        setRole(userRole);
      } else {
        // Clear user and role on logout
        setUser(null);
        setRole(null);
        localStorage.removeItem('userRole');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const login = async (email: string, password: string, role: UserRole) => {
    // Set role in local storage *before* signing in
    // This ensures onAuthStateChanged picks it up correctly
    localStorage.setItem('userRole', role);
    await signInWithEmailAndPassword(auth, email, password);
    // onAuthStateChanged will handle setting the user state
  };

  const register = async (email: string, password: string, name: string, role: UserRole) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    // Set role in local storage immediately after creation
    localStorage.setItem('userRole', role);
    
    // Update the profile and then update the local state
    await updateProfile(firebaseUser, { displayName: name });

    setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        name: name,
        role: role
    });
    setRole(role);
  };

  const logout = async () => {
    await signOut(auth);
    // onAuthStateChanged will handle cleanup
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
