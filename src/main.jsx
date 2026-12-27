import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      background: '#f1f5f9',
      minHeight: '100vh',
      padding: '40px',
      textAlign: 'center'
    }}>
      <h1>Painel do Afiliado</h1>
      <p>Seu painel de acompanhamento de vendas está começando!</p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
