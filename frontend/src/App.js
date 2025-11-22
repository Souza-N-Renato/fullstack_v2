import React, { useState } from 'react';
import './style.css'; // Importando seu CSS
import Auth from './Auth';
import Store from './Store';

function App() {
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="App">
      <h1 style={{marginTop: '20px'}}>Loja de Frutas Full Stack</h1>
      
      {/* Se existir usuário, mostra a Loja, senão mostra o Login/Cadastro */}
      {user ? (
        <Store user={user} onLogout={handleLogout} />
      ) : (
        <Auth onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;