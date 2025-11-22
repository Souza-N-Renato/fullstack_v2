import React, { useState } from "react";
import axios from 'axios';

const dadosProdutos = [
  { id: 1, nome: "Maçã", preco: 1.5, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiVbz3woChvR3vuJrR5Nq8uwe7NP1PNbFq4g&s" },
  { id: 2, nome: "Banana", preco: 1.0, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTiT3v7PuC0ntWBE1Ha9H5HMju_2MUirDtfg&s" },
  { id: 3, nome: "Laranja", preco: 2.0, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBJNERarzjKBt6-qcgguAKAHkgYKjjbxU9HA&s" },
  { id: 4, nome: "Leite", preco: 3.0, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTbQXwXMDoDScv3hYzwBgiRkA8QC9zJRQk-Q&s" },
  { id: 5, nome: "Pão", preco: 2.5, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG80PSyYNpG9tFomiRKDAk2Uu_F77QEOkYaA&s" }
];

function formatarPreco(preco) {
  return `R$ ${preco.toFixed(2)}`;
}

function Store({ user, onLogout }) {
  const [carrinho, setCarrinho] = useState({});

  const adicionarAoCarrinho = (produto) => {
    if (carrinho[produto.id]) {
      setCarrinho((prev) => ({ ...prev, [produto.id]: { ...produto, quantidade: prev[produto.id].quantidade + 1 } }));
    } else {
      setCarrinho((prev) => ({ ...prev, [produto.id]: { ...produto, quantidade: 1 } }));
    }
  };

  const removerDoCarrinho = (id) => {
    setCarrinho((prev) => {
      const novo = { ...prev };
      delete novo[id];
      return novo;
    });
  };

  const total = Object.values(carrinho).reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  // --- FUNÇÃO DE FINALIZAR COMPRA ---
  const handleFinalizarCompra = () => {
    if (total === 0) {
        alert("O carrinho está vazio!");
        return;
    }

    // Envia o pedido para o backend
    axios.post('http://localhost:3001/checkout', {
        cpf: user.cpf, // Pega o CPF do usuário logado
        total: total
    }).then((response) => {
        if (response.data.message === "Sucesso") {
            
            // Lógica de Máscara do Cartão
            const ultimosDigitos = user.cartao.slice(-4);
            const cartaoMascarado = `XXXXXXXXXXXX${ultimosDigitos}`;

            alert(`Compra realizada com sucesso no cartão cadastrado:\n${cartaoMascarado}`);
            
            setCarrinho({}); // Limpa o carrinho após o sucesso
        } else {
            alert("Houve um erro ao processar o pedido.");
        }
    }).catch(err => console.log(err));
  };

  return (
    <div>
        {/* Cabeçalho com Saudação e Cartão Mascarado */}
        <header style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', background: '#fff', marginBottom: '20px', alignItems: 'center' }}>
            <div>
                <span>Bem-vindo, <strong>{user.nome}</strong>!</span>
                <br/>
                <small style={{color: '#666'}}>
                    Cartão: **** **** **** {user.cartao.slice(-4)}
                </small>
            </div>
            <button onClick={onLogout} style={{background: '#e74c3c'}}>Sair</button>
        </header>

      <div className="container">
        <div className="product-list">
          <h2>Produtos</h2>
          <ul>
            {dadosProdutos.map((produto) => (
              <li key={produto.id}>
                <img src={produto.imagem} alt={produto.nome} width="50" />
                {produto.nome} - {formatarPreco(produto.preco)}
                <button onClick={() => adicionarAoCarrinho(produto)}>Adicionar</button>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="cart">
            <h2>Carrinho</h2>
             <ul>
                {Object.values(carrinho).map((item) => (
                    <li key={item.id}>
                        {item.nome} x {item.quantidade}
                        <button className="remove-btn" onClick={() => removerDoCarrinho(item.id)}>X</button>
                    </li>
                ))}
             </ul>
             
             {/* Área de Total e Botão de Finalizar */}
             <div style={{marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '10px'}}>
                <h3>Total: {formatarPreco(total)}</h3>
                
                <button 
                    onClick={handleFinalizarCompra}
                    style={{width: '100%', background: '#27ae60', fontSize: '16px', padding: '15px'}}
                >
                    Finalizar Compra
                </button>
             </div>
        </div>
      </div>
    </div>
  );
}

export default Store;