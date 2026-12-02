import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Auth } from '../../context/AuthContext.jsx';
import Sidebar from './Sidebar.jsx';
export default function Layout() { const { token } = useContext(Auth); if (!token)
    return <Navigate to="/login" replace/>; return <div className="shell"><Sidebar /><main><Outlet /></main></div>; }
