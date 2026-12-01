import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/reducers/store.js'
import { createTheme, ThemeProvider } from '@mui/material/styles'

const veloraTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#f59e0b',
      contrastText: '#0b0f19',
    },
    background: {
      default: '#0b0f19',
      paper: '#131a2a',
    },
  },
})

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <ThemeProvider theme={veloraTheme}>
      <App />
    </ThemeProvider>
  </Provider>,
)