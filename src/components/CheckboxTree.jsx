import React, { useMemo, useRef, useEffect } from 'react'
import { getNodeState, toggleNode } from '../checkboxUtils.js'

export default function CheckboxTree({ data, checked, setChecked, level=0 }){
  return (
    <div className="tree">
      {data.map(node => (
        <TreeNode
          key={node.id}
          node={node}
          checked={checked}
          setChecked={setChecked}
          level={level}
        />
      ))}
    </div>
  )
}

function TreeNode({ node, checked, setChecked, level }){
  const state = useMemo(()=>getNodeState(node, checked), [node, checked])
  const ref = useRef(null)

  useEffect(()=>{
    if (ref.current){
      ref.current.indeterminate = state === 'indeterminate'
    }
  }, [state])

  const handleChange = () => {
    setChecked(prev => toggleNode(node, new Set(prev)))
  }

  const hasChildren = node.children && node.children.length > 0
  return (
    <div className="group" aria-label={node.label}>
      <div className="item" style={{paddingLeft: `${level*16}px`}}>
        <input
          ref={ref}
          type="checkbox"
          className="checkbox"
          checked={state === 'checked'}
          onChange={handleChange}
          aria-checked={state === 'indeterminate' ? 'mixed' : (state === 'checked')}
          id={node.id}
        />
        <label htmlFor={node.id}>{node.label}</label>
      </div>
      {hasChildren && (
        <div className="pl-4">
          <CheckboxTree data={node.children} checked={checked} setChecked={setChecked} level={level+1} />
        </div>
      )}
    </div>
  )
}
