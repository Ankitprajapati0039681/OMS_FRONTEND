import React from 'react';
import { base } from '../../../api/config.js';
export default function ProductImage({ product }) {
  return product.image ? <img className="product-image" src={base.replace(/\/api$/, '') + product.image} alt={product.name} loading="lazy"/> : <div className="product-image placeholder" aria-label="No image">No image</div>;
}
