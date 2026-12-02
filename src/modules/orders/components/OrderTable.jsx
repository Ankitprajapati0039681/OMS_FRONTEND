import React from 'react';
import Table from '../../../components/Table.jsx';
import Badge from '../../../components/Badge.jsx';
import { money, date } from '../../../utils/format.js';
export default function OrderTable({ orders, actions }) { return <Table headers={['Order ID', 'Customer', 'Product', 'Qty', 'Total', 'Booked', 'Status', 'Payment', ...(actions ? ['Action'] : [])]} rows={orders.map(o => [<strong>{o.orderNumber}</strong>, o.customer, o.product, o.quantity, money(o.total), date(o.createdAt), <Badge value={o.status}/>, <Badge value={o.paymentStatus||'Unpaid'}/>, ...(actions ? [actions(o)] : [])])}/>; }
