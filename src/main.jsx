import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material'
import App from './App'
import { DataProvider } from './DataContext'
import './index.css'

const theme = createTheme({ palette: { primary: { main: '#0f766e' } } })

createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <BrowserRouter>
      <DataProvider><App /></DataProvider>
    </BrowserRouter>
  </ThemeProvider>
)
