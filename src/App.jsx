import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Layout from './components/layout/Layout.jsx';
import Login from './modules/auth/Login.jsx';
import Dashboard from './modules/dashboard/Dashboard.jsx';
import Book from './modules/orders/Book.jsx';
import Orders from './modules/orders/Orders.jsx';
import Production from './modules/production/Production.jsx';
import Reports from './modules/reports/Reports.jsx';
import Tickets from './modules/tickets/Tickets.jsx';
import Products from './modules/products/Products.jsx';
export default function App() { return <AuthProvider><BrowserRouter><Routes><Route path="/login" element={<Login />}/><Route path="/" element={<Layout />}><Route index element={<Dashboard />}/><Route path="products" element={<Products />}/><Route path="book" element={<Book />}/><Route path="orders" element={<Orders />}/><Route path="production" element={<Production />}/><Route path="reports" element={<Reports />}/><Route path="tickets" element={<Tickets />}/><Route path="*" element={<Navigate to="/" replace/>}/></Route></Routes></BrowserRouter></AuthProvider>; }
