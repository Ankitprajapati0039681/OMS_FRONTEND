import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { Auth } from '../../context/AuthContext.jsx';
const links = [['/', '▦', 'Dashboard'], ['/products', '▣', 'Products'], ['/book', '＋', 'Book order'], ['/orders', '▤', 'Order list'], ['/production', '⚙', 'Production'], ['/reports', '▥', 'Reports'], ['/tickets', '◈', 'Tickets']];
export default function Sidebar() { const { email, logout } = useContext(Auth); return <aside><div className="brand"><div className="logo">O</div><div><strong>OMS</strong><small>Management portal</small></div></div><div className="nav-label">WORKSPACE</div><nav>{links.map(([to, icon, label]) => <NavLink key={to} to={to} end={to === '/'}><span className="nav-icon">{icon}</span>{label}</NavLink>)}</nav><div className="sidebar-foot"><small>{email}</small><button className="logout" onClick={logout}>Sign out</button></div></aside>; }
