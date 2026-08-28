import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ChatbotPage from './pages/ChatbotPage';

function App() {
  return (
    <Router>
      <div
        className="app-shell"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(5, 13, 30, 0.42),
              rgba(5, 13, 30, 0.42)
            ),
            url(${process.env.PUBLIC_URL}/brain-neural-bg.png)
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
        </Routes>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1e293b',
              color: '#f1f5f9',
              fontFamily: 'Manrope',
              borderRadius: '8px',
              border: '1px solid #475569',
            },
            success: {
              style: {
                background: '#064e3b',
                color: '#10b981',
                border: '1px solid #10b981',
              },
              iconTheme: {
                primary: '#10b981',
                secondary: '#064e3b',
              },
            },
            error: {
              style: {
                background: '#7f1d1d',
                color: '#fca5a5',
                border: '1px solid #ef4444',
              },
              iconTheme: {
                primary: '#ef4444',
                secondary: '#7f1d1d',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;