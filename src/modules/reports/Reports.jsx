import React from 'react';
import { useState } from 'react';
import { useApi } from '../../hooks/useApi.js';
import { useData } from '../../hooks/useData.js';
import { money, date } from '../../utils/format.js';
import Notice from '../../components/Notice.jsx';
import Loading from '../../components/Loading.jsx';
import Heading from '../../components/Heading.jsx';
import Field from '../../components/Field.jsx';
import OrderTable from '../../modules/orders/components/OrderTable.jsx';
export default function Reports() { const api = useApi(); const [from, setFrom] = useState(''), [to, setTo] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false); const query = '?' + new URLSearchParams({ from, to }); const { data, error: loadError } = useData('/reports' + query); async function download() { setBusy(true); setError(''); try {
    const blob = await api('/reports/export' + query, { download: true });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'oms-report.xlsx';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
catch (e) {
    setError(e.message);
}
finally {
    setBusy(false);
} } return <><Heading title="Reports" description="Review booked orders and export the selected date range."><button disabled={busy || !data} onClick={download}>{busy ? 'Exporting…' : '↓ Export to Excel'}</button></Heading><section className="panel"><div className="filters"><Field label="From date"><input type="date" value={from} onChange={e => setFrom(e.target.value)}/></Field><Field label="To date"><input type="date" value={to} onChange={e => setTo(e.target.value)}/></Field><button className="secondary" onClick={() => { setFrom(''); setTo(''); }}>Clear dates</button></div><p className="muted">Dates refer to order booking dates (UTC). Revenue excludes cancelled orders.</p><Notice error={error || loadError}/><Loading data={data} error={loadError}/>{data && <><div className="report-summary"><span>Orders <strong>{data.totalOrders}</strong></span><span>Booked revenue <strong>{money(data.revenue)}</strong></span></div><OrderTable orders={data.orders}/></>}</section></>; }
