import React from 'react'

export default class ErrorBoundary extends React.Component{
  constructor(props){
    super(props)
    this.state = { error: null, info: null }
  }
  static getDerivedStateFromError(error){
    return { error }
  }
  componentDidCatch(error, info){
    this.setState({ error, info })
    console.error("ErrorBoundary caught:", error, info)
  }
  render(){
    if (this.state.error){
      return (
        <div style={{padding:20, background:'#2b0f0f', color:'#ffdede'}}>
          <h2>Something went wrong</h2>
          <pre style={{whiteSpace:'pre-wrap', fontSize:12}}>{String(this.state.error && this.state.error.toString())}</pre>
          <details style={{whiteSpace:'pre-wrap'}}>{this.state.info && this.state.info.componentStack}</details>
        </div>
      )
    }
    return this.props.children
  }
}
