import React from 'react';
export default function Notice({ error, success }) { return <>{error && <div role="alert" className="notice error">{error}</div>}{success && <div role="status" className="notice success">{success}</div>}</>; }
