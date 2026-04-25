
import React, { useEffect, useMemo, useState } from 'react'

const PRICES = {
  socket: 250,
  switcher: 220,
  light: 300,
  cableMeter: 35,
  panel: 1800,
  breaker: 180
}

export default function App() {
  const [qty, setQty] = useState(() => JSON.parse(localStorage.getItem('qty') || '{"socket":0,"switcher":0,"light":0,"cableMeter":0,"panel":0,"breaker":0}'))
  const [materials, setMaterials] = useState(() => JSON.parse(localStorage.getItem('materials') || '[]'))
  const [client, setClient] = useState(() => JSON.parse(localStorage.getItem('client') || '{"name":"","phone":"","address":""}'))
  const [tax, setTax] = useState(() => localStorage.getItem('tax') || '5%'

  )

  useEffect(() => localStorage.setItem('qty', JSON.stringify(qty)), [qty])
  useEffect(() => localStorage.setItem('materials', JSON.stringify(materials)), [materials])
  useEffect(() => localStorage.setItem('client', JSON.stringify(client)), [client])
  useEffect(() => localStorage.setItem('tax', tax), [tax])

  const laborTotal = useMemo(() =>
    Object.entries(qty).reduce((s,[k,v]) => s + (PRICES[k] || 0) * Number(v || 0), 0)
  , [qty])

  const materialsTotal = useMemo(() =>
    materials.reduce((s,m) => s + Number(m.price || 0) * Number(m.qty || 0), 0)
  , [materials])

  const taxRate = tax === '5%' ? 0.05 : tax === '3%' ? 0.03 : 0.2
  const subtotal = laborTotal + materialsTotal
  const taxAmount = Math.round(subtotal * taxRate * 100) / 100
  const total = subtotal + taxAmount

  const addMaterial = () => setMaterials([...materials, {name:'', qty:1, price:0}])

  return (
    <div style={{fontFamily:'Arial', padding:20, maxWidth:1000, margin:'0 auto'}}>
      <h1>Прайс Електромонтаж</h1>

      <h2>Клієнт</h2>
      <input placeholder="Ім'я" value={client.name} onChange={e=>setClient({...client,name:e.target.value})} />
      <input placeholder="Телефон" value={client.phone} onChange={e=>setClient({...client,phone:e.target.value})} style={{marginLeft:8}} />
      <input placeholder="Адреса" value={client.address} onChange={e=>setClient({...client,address:e.target.value})} style={{marginLeft:8, width:300}} />

      <h2 style={{marginTop:20}}>Роботи</h2>
      {Object.keys(PRICES).map(key => (
        <div key={key} style={{marginBottom:8}}>
          <label>{key} ({PRICES[key]} грн): </label>
          <input type="number" min="0" value={qty[key]} onChange={e=>setQty({...qty,[key]:e.target.value})} />
        </div>
      ))}

      <h2 style={{marginTop:20}}>Матеріали</h2>
      <button onClick={addMaterial}>Додати матеріал</button>
      {materials.map((m,i)=>(
        <div key={i} style={{marginTop:8}}>
          <input placeholder="Назва" value={m.name} onChange={e=>{
            const arr=[...materials]; arr[i].name=e.target.value; setMaterials(arr)
          }} />
          <input type="number" placeholder="К-сть" value={m.qty} onChange={e=>{
            const arr=[...materials]; arr[i].qty=e.target.value; setMaterials(arr)
          }} style={{marginLeft:8, width:80}} />
          <input type="number" placeholder="Ціна" value={m.price} onChange={e=>{
            const arr=[...materials]; arr[i].price=e.target.value; setMaterials(arr)
          }} style={{marginLeft:8, width:100}} />
        </div>
      ))}

      <h2 style={{marginTop:20}}>Оподаткування</h2>
      <select value={tax} onChange={e=>setTax(e.target.value)}>
        <option>5%</option>
        <option>3%</option>
        <option>ПДВ 20%</option>
      </select>

      <div style={{marginTop:30, padding:20, border:'1px solid #ccc', borderRadius:12}}>
        <h2>Кошторис</h2>
        <p>Роботи: {laborTotal} грн</p>
        <p>Матеріали: {materialsTotal} грн</p>
        <p>Податок: {taxAmount} грн</p>
        <h3>До сплати: {total} грн</h3>
        <button onClick={()=>window.print()}>Друк / PDF</button>
      </div>
    </div>
  )
}
