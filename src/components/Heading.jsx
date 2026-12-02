import React from 'react';
export default function Heading({ title, description, children }) { return <header className="page-head"><div><h1>{title}</h1><p>{description}</p></div>{children}</header>; }
