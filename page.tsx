
'use client'
import React, { useMemo, useState } from 'react'
import Stat from '@/components/Stat'
export default function Page(){
  const [insumos, setInsumos] = useState([{ nombre:'Tomate', cant:8, precio:1200 }, { nombre:'Harina', cant:4, precio:900 }])
  const costo = useMemo(()=> insumos.reduce((s,i)=> s + i.cant*i.precio, 0), [insumos])
  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">GastroGestión PRO</h1>
        <a href="mailto:Gestion.Gastro.pro@gmail.com" className="btn btn-accent">Contacto</a>
      </header>
      <section className="grid md:grid-cols-3 gap-4">
        <Stat label="Órdenes" value={12} />
        <Stat label="Costo insumos (demo)" value={`$ ${costo.toFixed(2)}`} />
        <Stat label="Cumplimiento BPM" value="96%" />
      </section>
      <section className="card p-5">
        <h2 className="text-lg font-semibold mb-2">Costeo rápido (demo)</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead><tr className="text-left text-gray-500"><th className="py-2 px-2">Insumo</th><th className="py-2 px-2">Cant.</th><th className="py-2 px-2">Precio</th><th className="py-2 px-2">$ Total</th></tr></thead>
            <tbody>
              {insumos.map((i,idx)=> (
                <tr key={idx} className="border-b last:border-0">
                  <td className="py-2 px-2">{i.nombre}</td>
                  <td className="py-2 px-2">{i.cant}</td>
                  <td className="py-2 px-2">$ {i.precio}</td>
                  <td className="py-2 px-2 font-medium">$ {(i.cant*i.precio).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <footer className="text-center text-xs text-gray-400">© 2025 GastroGestión PRO</footer>
    </main>
  )
}
