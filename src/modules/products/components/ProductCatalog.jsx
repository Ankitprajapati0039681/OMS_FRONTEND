import React,{useState} from 'react';
import ProductImage from './ProductImage.jsx';
import { money } from '../../../utils/format.js';
export default function ProductCatalog({ products, selectedId, onSelect }) {
  const [search,setSearch]=useState(''),[category,setCategory]=useState('');
  const categories=[...new Set(products.map(p=>p.category))].sort();
  const filtered=products.filter(p=>(!category||p.category===category)&&[p.name,p.sku,p.category,p.description||''].some(v=>v.toLowerCase().includes(search.toLowerCase())));
  return <><div className="filters"><input aria-label="Search products" placeholder="Search name, SKU or description" value={search} onChange={e=>setSearch(e.target.value)}/><select aria-label="Category" value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div>{!filtered.length&&<p className="empty">No products found.</p>}{categories.filter(c=>filtered.some(p=>p.category===c)).map(c=><section key={c} className="catalog-category"><h3>{c}</h3><div className="product-grid">{filtered.filter(p=>p.category===c).map(p=><article key={p._id} className={'product-card '+(selectedId===p._id?'selected-product':'')}><ProductImage product={p}/><div className="product-info"><h3>{p.name}</h3><p className="muted">SKU: {p.sku}</p><strong>{money(p.price)}</strong>{p.description&&<p className="product-description">{p.description}</p>}{onSelect&&<button type="button" className="small" onClick={()=>onSelect(p)} aria-pressed={selectedId===p._id}>{selectedId===p._id?'Selected':'Select product'}</button>}</div></article>)}</div></section>)}</>;
}
