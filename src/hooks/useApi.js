import { useContext } from 'react';
import { Auth } from '../context/AuthContext.jsx';
import { base } from '../api/config.js';
export function useApi() { const { token, logout } = useContext(Auth); return async (path, options = {}) => { const r = await fetch(base + path, { ...options, headers: { ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }), Authorization: `Bearer ${token}`, ...options.headers } }); if (r.status === 401) {
    logout();
    throw Error('Session expired');
} if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw Error(e.message || 'Request failed');
} return options.download ? r.blob() : r.json(); }; }
