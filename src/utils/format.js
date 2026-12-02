export const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n || 0);
export const date = d => d ? new Date(d).toISOString().slice(0, 10) : '—';
