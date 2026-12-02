import React, { createContext, useState } from 'react';
export const Auth = createContext();
export function AuthProvider({ children }) { const [session, setSession] = useState(() => { try {
    return JSON.parse(localStorage.getItem('oms-session')) || {};
}
catch {
    return {};
} }); const login = d => { localStorage.setItem('oms-session', JSON.stringify(d)); setSession(d); }; const logout = () => { localStorage.removeItem('oms-session'); setSession({}); }; return <Auth.Provider value={{ ...session, login, logout }}>{children}</Auth.Provider>; }
