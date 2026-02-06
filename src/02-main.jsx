import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// const h1 = React.createElement('div', null, React.createElement('ul', null, React.createElement('li', null, 'item 1'), React.createElement('li', null, 'item 2')));
const h1 = <div><ul><li>Hola React</li></ul></div>

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  h1
)
