import { useState, useEffect } from 'react';
import { useApi } from './useApi.js';
export function useData(path, keepPrevious = false) { const api = useApi(); const [data, setData] = useState(null), [error, setError] = useState(''), [version, setVersion] = useState(0); useEffect(() => { let active = true; if (!keepPrevious) setData(null); setError(''); api(path).then(d => active && setData(d)).catch(e => active && setError(e.message)); return () => { active = false; }; }, [path, version, keepPrevious]); return { data, error, reload: () => setVersion(v => v + 1) }; }
