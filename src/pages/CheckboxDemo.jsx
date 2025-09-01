import React, { useMemo, useState, useRef, useEffect } from 'react'
import CheckboxTree from '../components/CheckboxTree.jsx'
import { sampleData, collectIds } from '../checkboxUtils.js'

export default function CheckboxDemo(){
  const [checked, setChecked] = useState(new Set())
  const allIds = useMemo(()=> sampleData.flatMap(n => collectIds(n, []) ), [])
  const selectAllRef = useRef(null)

  const allChecked = checked.size === allIds.length
  const anyChecked = checked.size > 0
  const indeterminate = anyChecked && !allChecked

  useEffect(()=>{
    if (selectAllRef.current){
      selectAllRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  const toggleAll = () => {
    setChecked(prev => {
      const next = new Set(prev)
      if (next.size === allIds.length){
        // deselect all
        return new Set()
      } else {
        // select all
        return new Set(allIds)
      }
    })
  }

  return (
    <main>
      <section className="container mt-4">
        <div className="section-title">
          <h2>Nested Checkbox Component</h2>
          <span className="small">Select All • Parent • Child with indeterminate state</span>
        </div>

        <div className="card">
          <div className="item">
            <input
              ref={selectAllRef}
              type="checkbox"
              className="checkbox"
              checked={allChecked}
              onChange={toggleAll}
              aria-checked={indeterminate ? 'mixed' : allChecked}
              id="selectAll"
            />
            <label htmlFor="selectAll"><strong>Select All</strong></label>
          </div>

          <div className="mt-3">
            <CheckboxTree data={sampleData} checked={checked} setChecked={setChecked} />
          </div>

          <div className="mt-3">
            <div className="small">Checked IDs:</div>
            <code className="small">{JSON.stringify(Array.from(checked))}</code>
          </div>
        </div>
      </section>
    </main>
  )
}
