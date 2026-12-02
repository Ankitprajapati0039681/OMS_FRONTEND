import React from 'react';
import Badge from '../../../components/Badge.jsx';
import { date, money } from '../../../utils/format.js';

export default function ProductionOrderCard({ order, busy, onAdvance }) {
    const completed = order.productionStatus === 'Completed';
    const overdue = !completed && order.dueDate && date(order.dueDate) < new Date().toISOString().slice(0, 10);
    return <article className="production-card production-order-card">
        <div className="production-card-top">
            <span className="production-order-id" title={order.orderNumber}>{order.orderNumber}</span>
            <Badge value={order.paymentStatus || 'Unpaid'}/>
        </div>
        <h3 title={order.product}>{order.product}</h3>
        <p className="production-customer" title={order.customer}>{order.customer}</p>
        <div className="production-meta">
            <div><small>Quantity</small><strong>{order.quantity}</strong></div>
            <div><small>Order total</small><strong>{order.total == null ? '—' : money(order.total)}</strong></div>
        </div>
        <div className={'production-due' + (overdue ? ' production-overdue' : '')}>
            <span>Due: {date(order.dueDate)}</span>{overdue && <strong>Overdue</strong>}
        </div>
        {completed ? <div className="production-ready"><Badge value="Ready"/></div> :
            <button className="small production-action" disabled={busy} onClick={() => onAdvance(order)}>
                {order.productionStatus === 'Pending' ? 'Start production' : 'Complete production'} <span aria-hidden="true">→</span>
            </button>}
    </article>;
}
