// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';

// 💡 Ensure the App component is imported correctly (likely App.jsx)
import App from './App.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';

// 🎨 This is CRITICAL: It links your app to the compiled Tailwind CSS file.
import './styles/index.css';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
);