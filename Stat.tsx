
import React from 'react'
export default function Stat({ label, value }:{label:string, value:React.ReactNode}){
  return (<div className="card p-4"><div className="text-sm text-gray-500">{label}</div><div className="text-2xl font-semibold">{value}</div></div>)
}
