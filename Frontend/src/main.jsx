import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// THIS LINE IS CRITICAL:
import './index.css'; 
import { Provider } from 'react-redux';
import { store } from './store/store.js';

// ... rest of the file

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
)
