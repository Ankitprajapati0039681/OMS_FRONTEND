import React from 'react';
export default function Loading({ data, error }) { return <>{!data && !error && <p className="muted">Loading…</p>}</>; }
