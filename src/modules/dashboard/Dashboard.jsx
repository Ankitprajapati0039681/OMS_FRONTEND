import React from 'react';
import { NavLink } from 'react-router-dom';
import { useData } from '../../hooks/useData.js';
import { money } from '../../utils/format.js';
import Notice from '../../components/Notice.jsx';
import Loading from '../../components/Loading.jsx';
import Heading from '../../components/Heading.jsx';
import OrderTable from '../../modules/orders/components/OrderTable.jsx';
import DashboardCharts from './components/DashboardCharts.jsx';
export default function Dashboard() { const { data, error } = useData('/dashboard'); return <><Heading title="Dashboard" description="An overview of your order management operations."/><Notice error={error}/><Loading data={data} error={error}/>{data && <><div className="stats">{[['Total orders', data.totalOrders, '▤'], ['Booked revenue', money(data.revenue), '₹'], ['In production', data.productionCount, '⚙'], ['Open tickets', data.openTickets, '◈'], ['Collected payments',money(data.paidRevenue),'₹'], ['Outstanding',money(data.outstanding),'₹'], ['Overdue orders',data.overdue,'!']].map(([label, value, icon]) => <div className="stat" key={label}><span className="stat-icon">{icon}</span><span className="muted">{label}</span><strong>{value}</strong></div>)}</div><DashboardCharts data={data}/><section className="panel"><div className="section-head"><h2>Recent orders</h2><NavLink to="/orders">View all orders →</NavLink></div><OrderTable orders={data.recentOrders}/></section></>}</>; }
