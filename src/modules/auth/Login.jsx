import React from 'react';
import { useState, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { Auth } from '../../context/AuthContext.jsx';
import { base } from '../../api/config.js';
import Notice from '../../components/Notice.jsx';
import Field from '../../components/Field.jsx';
export default function Login() { const { login, token } = useContext(Auth); const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false); if (token)
    return <Navigate to="/" replace/>; async function submit(e) { e.preventDefault(); setBusy(true); setError(''); try {
    const r = await fetch(base + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    const d = await r.json();
    if (!r.ok)
        throw Error(d.message || 'Login failed');
    login(d);
}
catch (e) {
    setError(e.message);
}
finally {
    setBusy(false);
} } return <div className="login-screen"><form className="login-card" onSubmit={submit}><div className="logo">O</div><h1>Welcome to OMS</h1><p className="muted">Sign in to manage your orders.</p><Notice error={error}/><Field label="Email"><input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="username"/></Field><Field label="Password"><input type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password"/></Field><button disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button><small className="muted">Use the admin credentials configured in the backend .env file.</small></form></div>; }
