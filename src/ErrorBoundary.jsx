import { Component } from 'react'

/* Bir alt ağaç çökerse (WebGL, canvas, medya) sayfanın kalanı ayakta kalır.
   fallback verilmezse bölüm sessizce boş bırakılır. */
export default class ErrorBoundary extends Component {
  state = { hata: false }
  static getDerivedStateFromError() { return { hata: true } }
  componentDidCatch(e) { console.error('[ErrorBoundary]', e) }
  render() { return this.state.hata ? (this.props.fallback ?? null) : this.props.children }
}
