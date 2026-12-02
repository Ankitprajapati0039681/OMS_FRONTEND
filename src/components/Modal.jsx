import React, { useEffect, useRef } from 'react';
export default function Modal({ title, children, onClose, busy }) {
  const ref = useRef(null);
  useEffect(() => { const dialog = ref.current; dialog.showModal(); return () => dialog.close(); }, []);
  return <dialog ref={ref} className="modal" aria-labelledby="modal-title" onCancel={e=>{e.preventDefault(); if(!busy) onClose();}}><div className="section-head"><h2 id="modal-title">{title}</h2><button type="button" className="secondary small" disabled={busy} onClick={onClose} aria-label="Close">×</button></div>{children}</dialog>;
}
