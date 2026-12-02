import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApi } from '../../hooks/useApi.js';
import { useData } from '../../hooks/useData.js';
import { money } from '../../utils/format.js';
import Notice from '../../components/Notice.jsx';
import Heading from '../../components/Heading.jsx';
import Field from '../../components/Field.jsx';
import Loading from '../../components/Loading.jsx';
import ProductCatalog from '../products/components/ProductCatalog.jsx';
import ProductImage from '../products/components/ProductImage.jsx';

const initialOrder = { customer: '', email: '', quantity: '1', dueDate: '', notes: '', paymentMethod: 'Offline' };
export default function Book() {
  const api = useApi(), navigate = useNavigate();
  const { data: products, error: catalogError } = useData('/products');
  const [form, setForm] = useState(initialOrder), [selected, setSelected] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const update = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  async function submit(e) {
    e.preventDefault(); if (!selected || busy) return;
    setBusy(true); setError('');
    try { await api('/orders', { method: 'POST', body: JSON.stringify({ ...form, productId: selected._id }) }); navigate('/orders'); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <>
    <Heading title="Book order" description="Find a product, enter customer details and confirm your order."/>
    <div className="booking-layout">
      <section className="panel booking-catalog"><div className="section-head"><h2>1. Select product</h2><Link to="/products">Manage products</Link></div><p className="muted booking-hint">Search by name or SKU, filter by category, or switch to table view for a compact list.</p>
        <Notice error={catalogError}/><Loading data={products} error={catalogError}/>{products && <ProductCatalog products={products} selectedId={selected?._id} onSelect={p => { if (!busy) { setSelected(p); setError(''); } }} pageSize={6} defaultView="cards"/>}
        {selected && <div className="booking-selected-link"><span>✓ {selected.name} selected</span><a href="#order-details">Order details ↓</a></div>}
      </section>
      <form id="order-details" className="panel form-panel booking-form" onSubmit={submit}>
        <h2>2. Order details</h2><Notice error={error}/>
        {selected ? <div className="booking-selection"><ProductImage product={selected}/><div><small className="muted">Selected product</small><strong>{selected.name}</strong><small>{selected.sku} · {selected.category}</small>{selected.description && <small>{selected.description}</small>}<strong>{money(selected.price)} / unit</strong></div><button type="button" disabled={busy} className="small secondary" aria-label="Clear selected product" onClick={() => setSelected(null)}>×</button></div> : <p className="selected-summary">Select a product to continue.</p>}
        <fieldset className="product-form-fields" disabled={busy}><div className="form-grid">{[['customer','Customer name','text',true],['email','Customer email','email',false],['quantity','Quantity','number',true],['dueDate','Expected delivery','date',false]].map(([k,label,type,required]) => <Field key={k} label={label+(required?' *':'')}><input type={type} value={form[k]} onChange={update(k)} required={required} min={k==='quantity'?1:undefined} step={k==='quantity'?1:undefined}/></Field>)}</div>
        <Field label="Payment method"><select value={form.paymentMethod} onChange={update('paymentMethod')}><option value="Offline">Offline / pay later</option><option value="Online">Online — Razorpay</option></select></Field>
        <Field label="Notes"><textarea rows={3} value={form.notes} onChange={update('notes')}/></Field></fieldset>
        <div className="total"><span>Order total</span><strong>{money(Number(form.quantity) * (selected?.price || 0))}</strong></div>
        <div className="actions"><button disabled={busy || !selected}>{busy ? 'Saving…' : 'Book order'}</button><button type="button" className="secondary" disabled={busy} onClick={() => { setForm(initialOrder); setSelected(null); setError(''); }}>Reset</button></div>
      </form>
    </div>
  </>;
}
