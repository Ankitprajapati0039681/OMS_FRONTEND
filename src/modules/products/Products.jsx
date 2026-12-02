import React, { useState } from 'react';
import Heading from '../../components/Heading.jsx';
import Notice from '../../components/Notice.jsx';
import Loading from '../../components/Loading.jsx';
import Modal from '../../components/Modal.jsx';
import { useData } from '../../hooks/useData.js';
import { useApi } from '../../hooks/useApi.js';
import ProductForm from './components/ProductForm.jsx';
import ProductCatalog from './components/ProductCatalog.jsx';

export default function Products() {
  const { data, error, reload } = useData('/products', true);
  const api = useApi();
  const [form, setForm] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [success, setSuccess] = useState('');
  async function remove() {
    setBusy(true); setDeleteError(''); setSuccess('');
    try {
      await api(`/products/${deleting._id}`, { method: 'DELETE' });
      setDeleting(null); setSuccess('Product deleted successfully'); reload();
    } catch (err) { setDeleteError(err.message); }
    finally { setBusy(false); }
  }
  return <>
    <Heading title="Products" description="Manage your product catalog and categories."><button onClick={() => { setSuccess(''); setForm({}); }}>+ Add product</button></Heading>
    <Notice error={error} success={success}/>
    <div className="panel"><Loading data={data} error={error}/>{data && <ProductCatalog products={data} onEdit={product => { setSuccess(''); setForm(product); }} onDelete={product => { setDeleteError(''); setDeleting(product); }}/>}</div>
    {form && <ProductForm product={form._id ? form : null} categories={[...new Set((data || []).map(p => p.category))]} onClose={() => setForm(null)} onSaved={() => { setSuccess(form._id ? 'Product updated successfully' : 'Product added successfully'); setForm(null); reload(); }}/>}
    {deleting && <Modal title="Delete product?" busy={busy} onClose={() => setDeleting(null)}><Notice error={deleteError}/><p>Delete <strong>{deleting.name}</strong> ({deleting.sku}) from the catalog?</p><p className="muted">This product will no longer be available for new bookings. Existing orders retain their saved product details. This action cannot be undone.</p><div className="actions"><button type="button" className="danger-button" disabled={busy} onClick={remove}>{busy ? 'Deleting…' : 'Delete product'}</button><button type="button" className="secondary" disabled={busy} onClick={() => setDeleting(null)}>Cancel</button></div></Modal>}
  </>;
}
