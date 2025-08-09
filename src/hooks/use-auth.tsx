"use client";

import type { User, UserRole } from "@/lib/types";
import { useState, useEffect, useCallback } from "react";

const studentUser: User = {
  uid: "student123",
  email: "student@lak.edu",
  name: "Taro Student",
  role: "student",
};

const teacherUser: User = {
  uid: "teacher456",
  email: "teacher@lak.edu",
  name: "Yoko Sensei",
  role: "teacher",
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('student');

  useEffect(() => {
    // This is a mock authentication. 
    // In a real app, you would handle login state and user roles.
    const urlParams = new URLSearchParams(window.location.search);
    const roleParam = urlParams.get('role');

    if (roleParam === 'teacher') {
        setUser(teacherUser);
        setRole('teacher');
    } else {
        setUser(studentUser);
        setRole('student');
    }
  }, []);


  return { user, role };
}
