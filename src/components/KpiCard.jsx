import React from 'react'

export default function KpiCard({ title, value, sub }){
  return (
    <div className="card">
      <div className="kpi">
        <div>
          <div className="label">{title}</div>
          <div className="value">{value}</div>
        </div>
        <span className="badge">{sub}</span>
      </div>
    </div>
  )
}
