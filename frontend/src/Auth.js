import React, { useState } from 'react';
import axios from 'axios';

function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true); // Alternar entre Login e Cadastro
  const [mensagem, setMensagem] = useState('');
  
  // Estados do formulário
  const [nome, setNome] = useState('');
  const [documento, setDocumento] = useState('');
  const [cartao, setCartao] = useState('');
  const [senha, setSenha] = useState('');

  // VALIDAÇÃO DE REGRAS
  const validarCampos = () => {
    if (!isLogin) { // Regras apenas para cadastro
      if (nome.length < 1 || nome.length > 30) return "Nome deve ter entre 1 e 30 caracteres.";
      if (documento.length < 1 || documento.length > 11) return "Documento deve ter entre 1 e 11 caracteres.";
      if (cartao.length !== 16) return "Cartão deve ter exatamente 16 caracteres.";
      if (senha.length !== 4) return "Senha deve ter exatamente 4 caracteres.";
    }
    return null; // Sem erros
  };

  const handleCadastro = () => {
    const erro = validarCampos();
    if (erro) {
      setMensagem(erro);
      return;
    }

    axios.post('http://localhost:3001/register', {
      nome, documento, cartao, senha
    }).then((response) => {
      // Backend retorna mensagem de sucesso ou erro de banco
      if(response.data.message.includes("Sucesso")) {
          setMensagem("Sucesso! Faça login agora.");
          setIsLogin(true); // Manda para tela de login
      } else {
          setMensagem(response.data.message);
      }
    });
  };

  const handleLogin = () => {
    axios.post('http://localhost:3001/login', {
      documento, senha
    }).then((response) => {
      if (response.data.user) {
        onLoginSuccess(response.data.user);
      } else {
        setMensagem("Mensagem: Dados não cadastrados ou incorretos.");
      }
    });
  };

  return (
    <div className="auth-container" style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2>{isLogin ? "Área de Login" : "Cadastre-se"}</h2>
      
      {!isLogin && (
        <>
          <input type="text" placeholder="Nome Sobrenome" onChange={(e) => setNome(e.target.value)} style={inputStyle}/>
          <input type="text" placeholder="Cartão (16 dígitos)" onChange={(e) => setCartao(e.target.value)} style={inputStyle}/>
        </>
      )}
      
      <input type="text" placeholder="Documento (CPF)" onChange={(e) => setDocumento(e.target.value)} style={inputStyle}/>
      <input type="password" placeholder="Senha (4 dígitos)" onChange={(e) => setSenha(e.target.value)} style={inputStyle}/>

      <button onClick={isLogin ? handleLogin : handleCadastro} style={btnStyle}>
        {isLogin ? "Entrar" : "Cadastrar"}
      </button>

      {mensagem && <p style={{ color: mensagem.includes('Sucesso') ? 'green' : 'red', marginTop: '10px' }}>{mensagem}</p>}

      <p style={{ marginTop: '20px', fontSize: '0.9em' }}>
        {isLogin ? "Não tem conta?" : "Já tem conta?"}
        <span onClick={() => { setIsLogin(!isLogin); setMensagem(''); }} style={{ color: '#3498db', cursor: 'pointer', fontWeight: 'bold', marginLeft: '5px' }}>
          {isLogin ? "Cadastre-se aqui" : "Faça Login"}
        </span>
      </p>
    </div>
  );
}

const inputStyle = { width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' };
const btnStyle = { width: '100%', padding: '10px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' };

export default Auth;