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

  const updateUserRole = useCallback(() => {
    if (typeof window !== "undefined") {
      const storedRole = localStorage.getItem("userRole");
      if (storedRole === 'teacher') {
        setUser(teacherUser);
      } else {
        setUser(studentUser);
      }
    }
  }, []);

  useEffect(() => {
    updateUserRole();

    window.addEventListener('storage', updateUserRole);

    return () => {
      window.removeEventListener('storage', updateUserRole);
    };
  }, [updateUserRole]);

  return { user };
}
