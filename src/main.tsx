import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/index.css'
import { App } from './App'
import { FramePage } from './pages/Frame'

// #/_frame/... is one example without the docs around it. The device tab shows it in an iframe.
const frame = window.location.hash.startsWith('#/_frame/')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {frame ? <FramePage /> : <App />}
  </React.StrictMode>,
)
