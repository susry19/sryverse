import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource-variable/instrument-sans/wght.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-ext-400.css'
import './index.css'
import App from './App.jsx'

/* Gözlemci desteklemeyen tarayıcıda hiçbir içerik gizli kalmasın: her öğe görünür sayılır */
if (typeof window.IntersectionObserver === 'undefined') {
  window.IntersectionObserver = class {
    constructor(cb) { this.cb = cb }
    observe(target) { setTimeout(() => this.cb([{ target, isIntersecting: true, intersectionRatio: 1 }], this), 0) }
    unobserve() {}
    disconnect() {}
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
)
