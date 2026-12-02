import React,{useState} from 'react';
import Heading from '../../components/Heading.jsx';
import Notice from '../../components/Notice.jsx';
import Loading from '../../components/Loading.jsx';
import { useData } from '../../hooks/useData.js';
import ProductForm from './components/ProductForm.jsx';
import ProductCatalog from './components/ProductCatalog.jsx';
export default function Products(){const {data,error,reload}=useData('/products');const [show,setShow]=useState(false),[success,setSuccess]=useState('');return <><Heading title="Products" description="Manage your product catalog and categories."><button onClick={()=>setShow(true)}>+ Add product</button></Heading><Notice error={error} success={success}/><div className="panel"><Loading data={data} error={error}/>{data&&<ProductCatalog products={data}/>}</div>{show&&<ProductForm categories={[...new Set((data||[]).map(p=>p.category))]} onClose={()=>setShow(false)} onSaved={()=>{setShow(false);setSuccess('Product added successfully');reload();}}/>}</>;}
