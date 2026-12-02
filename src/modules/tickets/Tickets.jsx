import React from 'react';
import { useState } from 'react';
import { useApi } from '../../hooks/useApi.js';
import { useData } from '../../hooks/useData.js';
import Notice from '../../components/Notice.jsx';
import Loading from '../../components/Loading.jsx';
import Badge from '../../components/Badge.jsx';
import Heading from '../../components/Heading.jsx';
import Table from '../../components/Table.jsx';
import Field from '../../components/Field.jsx';
const blankTicket = { subject: '', description: '', orderNumber: '', priority: 'Medium' };
export default function Tickets() { const api = useApi(); const { data, error: loadError, reload } = useData('/tickets'); const [form, setForm] = useState(blankTicket), [error, setError] = useState(''), [success, setSuccess] = useState(''), [busy, setBusy] = useState(false), [resolve, setResolve] = useState(null), [resolution, setResolution] = useState(''); const update = k => e => setForm(f => ({ ...f, [k]: e.target.value })); async function create(e) { e.preventDefault(); setBusy(true); setError(''); setSuccess(''); try {
    await api('/tickets', { method: 'POST', body: JSON.stringify(form) });
    setForm(blankTicket);
    setSuccess('Ticket created.');
    reload();
}
catch (e) {
    setError(e.message);
}
finally {
    setBusy(false);
} } async function finish(e) { e.preventDefault(); setBusy(true); setError(''); try {
    await api('/tickets/' + resolve._id + '/resolve', { method: 'PATCH', body: JSON.stringify({ resolution }) });
    setResolve(null);
    setResolution('');
    setSuccess('Ticket resolved.');
    reload();
}
catch (e) {
    setError(e.message);
}
finally {
    setBusy(false);
} } return <><Heading title="Tickets" description="Raise customer or internal queries and record their resolutions."/><Notice error={error || loadError} success={success}/><form className="panel form-panel" onSubmit={create}><h2>Raise a ticket</h2><div className="form-grid"><Field label="Subject *"><input required value={form.subject} onChange={update('subject')}/></Field><Field label="Order ID (optional)"><input value={form.orderNumber} onChange={update('orderNumber')}/></Field><Field label="Priority"><select value={form.priority} onChange={update('priority')}>{['Low', 'Medium', 'High'].map(p => <option key={p}>{p}</option>)}</select></Field></div><Field label="Description *"><textarea required rows="3" value={form.description} onChange={update('description')}/></Field><button disabled={busy}>Raise ticket</button></form>{resolve && <form className="panel" onSubmit={finish}><h2>Resolve: {resolve.subject}</h2><Field label="Resolution *"><textarea required value={resolution} onChange={e => setResolution(e.target.value)}/></Field><div className="actions"><button disabled={busy}>Save resolution</button><button type="button" className="secondary" onClick={() => setResolve(null)}>Cancel</button></div></form>}<section className="panel"><h2>All tickets</h2><Loading data={data} error={loadError}/>{data && <Table headers={['Subject / Query', 'Order', 'Priority', 'Status', 'Resolution', 'Action']} rows={data.map(t => [<><strong>{t.subject}</strong><div className="muted wrap-text">{t.description}</div></>, t.orderNumber || '—', <Badge value={t.priority}/>, <Badge value={t.status}/>, <div className="wrap-text">{t.resolution || '—'}</div>, t.status === 'Open' ? <button className="small" onClick={() => { setResolve(t); setResolution(''); }}>Resolve</button> : '—'])}/>}</section></>; }
