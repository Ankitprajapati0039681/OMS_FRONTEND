import React, { useMemo, useState } from 'react';
import ProductImage from './ProductImage.jsx';
import { money } from '../../../utils/format.js';

export default function ProductCatalog({ products, selectedId, onSelect, onEdit, onDelete, pageSize = 12, defaultView = 'table' }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [view, setView] = useState(defaultView);
  const [page, setPage] = useState(1);
  const categories = useMemo(() => [...new Set(products.map(p => p.category).filter(Boolean))].sort(), [products]);
  const activeCategory = categories.includes(category) ? category : '';
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter(p => (!activeCategory || p.category === activeCategory) &&
      [p.name, p.sku, p.category, p.description].some(v => String(v || '').toLowerCase().includes(query)));
  }, [products, search, activeCategory]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);
  const clear = () => { setSearch(''); setCategory(''); setPage(1); };
  const actions = p => <div className="catalog-actions">
    {onSelect && <button type="button" className={'small ' + (selectedId === p._id ? 'selected-choice' : '')} onClick={() => onSelect(p)} aria-pressed={selectedId === p._id} aria-label={`${selectedId === p._id ? 'Selected' : 'Select'} ${p.name}`}>{selectedId === p._id ? '✓ Selected' : 'Select'}</button>}
    {onEdit && <button type="button" className="small secondary" onClick={() => onEdit(p)} aria-label={`Edit ${p.name}`}>Edit</button>}
    {onDelete && <button type="button" className="small danger-outline" onClick={() => onDelete(p)} aria-label={`Delete ${p.name}`}>Delete</button>}
  </div>;
  return <div className="catalog">
    <div className="catalog-toolbar">
      <div className="catalog-search"><label className="catalog-label" htmlFor="catalog-search">Search products</label><input id="catalog-search" placeholder="Name, SKU or description" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}/></div>
      <div className="catalog-category-filter"><label className="catalog-label" htmlFor="catalog-category">Category</label><select id="catalog-category" value={activeCategory} onChange={e => { setCategory(e.target.value); setPage(1); }}><option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select></div>
      <div className="catalog-view-toggle" role="group" aria-label="Product view"><button type="button" className="small" aria-pressed={view === 'table'} onClick={() => setView('table')}>☰ Table</button><button type="button" className="small" aria-pressed={view === 'cards'} onClick={() => setView('cards')}>▦ Cards</button></div>
    </div>
    <div className="catalog-result"><span role="status">{filtered.length ? `${start + 1}–${start + visible.length} of ${filtered.length} products` : '0 products'}{filtered.length !== products.length && ` (${products.length} total)`}</span>{(search || activeCategory) && <button type="button" className="small secondary" onClick={clear}>Clear filters</button>}</div>
    {!visible.length ? <div className="catalog-empty"><strong>{products.length ? 'No matching products' : 'No products yet'}</strong><p>{products.length ? 'Try another search or category.' : 'Add a product to get started.'}</p>{products.length > 0 && <button type="button" className="secondary small" onClick={clear}>Show all products</button>}</div> : view === 'table' ?
      <div className="table-wrap catalog-table"><table><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Price</th>{(onSelect || onEdit || onDelete) && <th>Actions</th>}</tr></thead><tbody>{visible.map(p => <tr key={p._id} className={selectedId === p._id ? 'catalog-selected-row' : ''}><td><div className="catalog-table-product"><ProductImage product={p}/><div><strong title={p.name}>{p.name}</strong>{p.description && <small title={p.description}>{p.description}</small>}</div></div></td><td>{p.sku}</td><td>{p.category}</td><td><strong>{money(p.price)}</strong></td>{(onSelect || onEdit || onDelete) && <td>{actions(p)}</td>}</tr>)}</tbody></table></div> :
      <div className={'product-grid catalog-grid ' + (onSelect ? 'booking-product-grid' : '')}>{visible.map(p => <article key={p._id} className={'product-card ' + (selectedId === p._id ? 'selected-product' : '')}><ProductImage product={p}/><div className="product-info"><span className="catalog-category-tag" title={p.category}>{p.category}</span><h3 title={p.name}>{p.name}</h3><p className="muted catalog-sku" title={p.sku}>SKU: {p.sku}</p><strong>{money(p.price)}</strong>{p.description && <p className="product-description catalog-description" title={p.description}>{p.description}</p>}{actions(p)}</div></article>)}</div>}
    {pages > 1 && <div className="catalog-pagination" aria-label="Product pagination"><button type="button" className="secondary small" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>← Previous</button><label className="catalog-page-select">Page <select aria-label="Go to page" value={currentPage} onChange={e => setPage(Number(e.target.value))}>{Array.from({ length: pages }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}</select> of {pages}</label><button type="button" className="secondary small" disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}>Next →</button></div>}
  </div>;
}
