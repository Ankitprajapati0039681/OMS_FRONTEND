import React, { useState } from 'react';
import { useApi } from '../../hooks/useApi.js';
import { useData } from '../../hooks/useData.js';
import Notice from '../../components/Notice.jsx';
import Loading from '../../components/Loading.jsx';
import Heading from '../../components/Heading.jsx';
import ProductionOrderCard from './components/ProductionOrderCard.jsx';

const stages = [
    { name: 'Pending', className: 'pending', description: 'Waiting to start' },
    { name: 'In Progress', className: 'working', description: 'Currently in production' },
    { name: 'Completed', className: 'finished', description: 'Production finished' },
];

export default function Production() {
    const api = useApi();
    const { data, error: loadError, reload } = useData('/production');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function advance(order) {
        setBusy(true);
        setError('');
        try {
            await api('/production/' + order._id, {
                method: 'PATCH',
                body: JSON.stringify({ productionStatus: order.productionStatus === 'Pending' ? 'In Progress' : 'Completed' }),
            });
            reload();
        } catch (e) {
            setError(e.message);
        } finally {
            setBusy(false);
        }
    }

    return <>
        <Heading title="Production" description="Track every order from pending to completed."/>
        <Notice error={error || loadError}/>
        <Loading data={data} error={loadError}/>
        {data && <div className="production-grid production-board">
            {stages.map(stage => {
                const orders = data.filter(order => order.productionStatus === stage.name);
                return <section className={'panel lane production-lane ' + stage.className} key={stage.name}>
                    <header className="production-lane-header">
                        <div className="section-head"><h2><span className="production-stage-dot"/>{stage.name}</h2><span className="count">{orders.length}</span></div>
                        <p>{stage.description}</p>
                    </header>
                    <div className="production-lane-scroll" tabIndex={orders.length > 5 ? 0 : undefined} role="region" aria-label={stage.name + ' orders'}>
                        {orders.map(order => <ProductionOrderCard key={order._id} order={order} busy={busy} onAdvance={advance}/>)}
                        {!orders.length && <div className="production-empty"><span aria-hidden="true">▤</span><strong>No orders</strong><small>Orders will appear here.</small></div>}
                    </div>
                </section>;
            })}
        </div>}
    </>;
}
