import React from 'react';
export default function Badge({ value }) { return <span className={'badge ' + value.toLowerCase().replaceAll(' ', '-')}>{value}</span>; }
