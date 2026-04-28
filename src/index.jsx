import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './App.css'

class GoblinCalculator extends HTMLElement {
  connectedCallback() {
    const root = ReactDOM.createRoot(this)
    root.render(<App />)
  }

  disconnectedCallback() {
    ReactDOM.unmountComponentAtNode(this)
  }
}

customElements.define('goblin-calculator', GoblinCalculator)
