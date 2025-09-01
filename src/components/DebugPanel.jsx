import React, { useEffect, useState } from 'react'

export default function DebugPanel(){
  const [logs, setLogs] = useState([])
  useEffect(()=>{
    // simple log capture
    const push = (msg) => setLogs(l => [msg, ...l].slice(0,50))
    const origErr = console.error
    console.error = (...args) => { try{ push(args.map(a=>String(a)).join(' ')) }catch{}; origErr(...args) }

    window.addEventListener('error', (e) => {
      push('uncaught error: ' + (e.error ? (e.error.stack || e.error.message) : e.message))
    })
    window.addEventListener('unhandledrejection', (e) => {
      push('unhandled rejection: ' + (e.reason ? (e.reason.stack || e.reason) : String(e.reason)))
    })
    return ()=>{
      console.error = origErr
    }
  },[])
  if (logs.length === 0) return null
  return (
    <div style={{position:'fixed', right:12, bottom:12, width:420, maxHeight:'40vh', overflow:'auto', zIndex:9999, background:'rgba(0,0,0,0.7)', color:'#fff', padding:8, borderRadius:8, fontSize:12}}>
      <div style={{fontWeight:700, marginBottom:6}}>Debug log (most recent first)</div>
      <div style={{display:'flex', flexDirection:'column', gap:6}}>
        {logs.map((l,i)=> <div key={i} style={{opacity:0.9, borderBottom:'1px solid rgba(255,255,255,0.06)', paddingBottom:6}}>{l}</div>)}
      </div>
    </div>
  )
}
