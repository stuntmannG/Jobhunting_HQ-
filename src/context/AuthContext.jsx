import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';

const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => onAuthStateChanged(auth, (u) => { setUser(u); setLoading(false); }), []);
  const login = (e,p) => signInWithEmailAndPassword(auth, e, p);
  const signup = (e,p) => createUserWithEmailAndPassword(auth, e, p);
  const logout = () => signOut(auth);
  return <Ctx.Provider value={{ user, login, signup, logout }}>{!loading && children}</Ctx.Provider>
}
export const useAuth = () => useContext(Ctx);