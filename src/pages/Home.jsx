import React from 'react'
import KpiCard from '../components/KpiCard.jsx'

export default function Home(){
  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1>Unified Monitoring Framework</h1>
            <p className="small">Pixel-perfect responsive layout (Desktop ↔ Mobile), implemented with Flexbox/Grid, accessible components, and WCAG-aware contrast.</p>
            <div className="cta">
              <a className="button" href="https://www.figma.com" target="_blank" rel="noreferrer" aria-label="View Figma">View Figma</a>
              <button className="button secondary" aria-label="Primary Action">Primary Action</button>
            </div>
          </div>
          <div className="panel card" aria-label="Right Panel">
            <div className="small">Live status</div>
            <div className="grid grid-3 mt-3">
              <div className="card">
                <div className="label">Latency</div>
                <div className="value">112 ms</div>
              </div>
              <div className="card">
                <div className="label">Throughput</div>
                <div className="value">7.4 k/s</div>
              </div>
              <div className="card">
                <div className="label">Errors</div>
                <div className="value">0.02%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-title">
            <h2>Key Metrics</h2>
            <span className="small">Mobile-first • Keyboard accessible</span>
          </div>
          <div className="grid grid-3">
            <KpiCard title="Active Users" value="12,480" sub="+4.1% WoW"/>
            <KpiCard title="Sessions" value="63,104" sub="+2.4% WoW"/>
            <KpiCard title="Conversion" value="3.24%" sub="+0.18 pp"/>
          </div>
          <div className="grid grid-3 mt-4">
            <div className="card">
              <div className="label">Traffic Sources</div>
              <div className="small mt-2">Grid auto-adjusts from 3 → 2 → 1 columns at 1024px and 768px.</div>
            </div>
            <div className="card">
              <div className="label">Incidents</div>
              <ul className="small mt-2">
                <li>09:40—Resolved cache invalidation</li>
                <li>08:15—Autoscaling event</li>
              </ul>
            </div>
            <div className="card">
              <div className="label">Notes</div>
              <p className="small mt-2">Focusable buttons, links, and menu. Tested with keyboard navigation.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
