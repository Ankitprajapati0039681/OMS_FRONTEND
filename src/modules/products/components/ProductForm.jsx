import React, { useState, useEffect } from 'react';
import Modal from '../../../components/Modal.jsx';
import Field from '../../../components/Field.jsx';
import Notice from '../../../components/Notice.jsx';
import { useApi } from '../../../hooks/useApi.js';
import ProductImage from './ProductImage.jsx';

export default function ProductForm({ product, onClose, onSaved, categories }) {
  const api = useApi();
  const [file, setFile] = useState(null), [preview, setPreview] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const editing = Boolean(product?._id);
  useEffect(() => { if (!file) { setPreview(''); return; } const url = URL.createObjectURL(file); setPreview(url); return () => URL.revokeObjectURL(url); }, [file]);
  async function submit(e) {
    e.preventDefault(); setError('');
    if (file && file.size > 5 * 1024 * 1024) { setError('Image must be 5 MB or smaller'); return; }
    const body = new FormData(e.currentTarget);
    if (!file) body.delete('image');
    setBusy(true);
    try { await api(editing ? `/products/${product._id}` : '/products', { method: editing ? 'PUT' : 'POST', body }); onSaved(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <Modal title={editing ? 'Edit product' : 'Add product'} onClose={onClose} busy={busy}>
    <form onSubmit={submit}><Notice error={error}/><fieldset disabled={busy} className="product-form-fields"><div className="form-grid">
      <Field label="Product name *"><input name="name" defaultValue={product?.name || ''} required maxLength={150}/></Field>
      <Field label="SKU *"><input name="sku" defaultValue={product?.sku || ''} required maxLength={80}/></Field>
      <Field label="Category *"><input name="category" defaultValue={product?.category || ''} list="product-categories" required maxLength={80}/><datalist id="product-categories">{categories.map(c => <option key={c} value={c}/>)}</datalist></Field>
      <Field label="Price (₹) *"><input name="price" defaultValue={product?.price ?? ''} type="number" min="0" step="0.01" required/></Field>
    </div><Field label="Description"><textarea name="description" defaultValue={product?.description || ''} maxLength={2000} rows={3}/></Field>
    <Field label={`${editing ? 'Replace product image (optional)' : 'Product image'} — JPG, PNG, WebP; max 5 MB`}><input name="image" type="file" accept="image/jpeg,image/png,image/webp" onChange={e => setFile(e.target.files[0] || null)}/></Field>
    {preview ? <img className="upload-preview" src={preview} alt="Selected image preview"/> : editing && product.image ? <div className="existing-product-image"><ProductImage product={product}/><small className="muted">Current image will be retained unless replaced.</small></div> : null}</fieldset>
    <div className="actions"><button disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Save product'}</button><button type="button" className="secondary" disabled={busy} onClick={onClose}>Cancel</button></div></form>
  </Modal>;
}
