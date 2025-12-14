
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import App from './App'
import './assets/scss/index.scss'
import "./components/i18n"; 
import './reset.css'

createRoot(document.getElementById('root')!).render(
  
    <BrowserRouter> 
      <App />
    </BrowserRouter>
 
)
