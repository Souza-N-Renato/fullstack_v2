# 🍎 Loja de Frutas - Projeto Full Stack

Este é um projeto de e-commerce Full Stack desenvolvido como parte da graduação em Ciência da Computação. O sistema simula uma loja de frutas, permitindo cadastro de clientes, login, adição de itens ao carrinho e finalização de compras com integração ao banco de dados.

## 🚀 Tecnologias Utilizadas

* **Frontend:** React.js, JavaScript, HTML5, CSS3.
* **Backend:** Node.js, Express.js.
* **Banco de Dados:** MySQL.
* **Comunicação:** Axios, CORS.

---

## ⚙️ Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:
* [Node.js](https://nodejs.org/en/)
* [MySQL Server](https://dev.mysql.com/downloads/mysql/) (ou XAMPP/WAMP)
* MySQL Workbench (opcional, para visualizar o banco)

---

## 🛠️ Instalação e Configuração

Siga os passos abaixo na ordem exata para rodar o projeto.

### Passo 1: Configurar o Banco de Dados (MySQL)

1.  Abra seu cliente MySQL (Workbench ou linha de comando).
2.  Crie o banco de dados e as tabelas executando o script SQL completo do projeto.
3.  **Importante:** O sistema requer um "Funcionário do Sistema" (ID 1) para registrar pedidos online. O script SQL já inclui essa inserção.

> **Nota sobre a conexão:**
> Verifique o arquivo `backend/db.js`. Ele está configurado para conectar com:
> * **Usuário:** `dono` (ou `root`)
> * **Senha:** `1234` (ou vazio `''` se usar XAMPP)
>
> Certifique-se de que seu MySQL tem esse usuário criado ou atualize o arquivo `db.js` com suas credenciais locais.

### Passo 2: Configurar o Backend (Servidor)

Abra um terminal, navegue até a pasta do backend e instale as dependências:

```bash
cd backend
npm install
