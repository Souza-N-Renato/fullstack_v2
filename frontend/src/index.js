import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css'; // Importa seus estilos globais
import App from './App'; // Importa o componente principal

// Seleciona a DIV 'root' do seu index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// Renderiza o App dentro dela
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);