import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {HelloWorldApp} from './HelloWorldApp'


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <HelloWorldApp 
      user={{ name: 'CARINCHO', lastName: 'DIAZ' }}
      id={1}
      title={'Hola Props'}
      book={'El principito'}
      />
  </StrictMode>,

)
