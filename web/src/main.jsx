import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// BrowserRouter wraps the app so App.jsx can switch pages based on the URL
import { BrowserRouter } from 'react-router-dom';
// normalize.css evens out the default styles between browsers before my own CSS loads
import 'normalize.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
