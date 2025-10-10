import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { configureStore } from '@reduxjs/toolkit'
import { persistStore } from 'redux-persist'

// const store = configureStore({

// });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      {/* <Provider store={store}>
        <PersistGate loading={null} persistor={persistStore(store)}> */}
          <App />
        {/* </PersistGate>
      </Provider> */}
    </BrowserRouter>
  </StrictMode>,
)
