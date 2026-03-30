import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import axios from 'axios'
import App_1 from './App_1.jsx'


// const promise=axios.get('http://localhost:3001/notes')
// console.log(promise)
// promise.then(response => {
//   console.log(response)
// })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
