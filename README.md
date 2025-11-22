# 🍎 Loja de Frutas - Projeto Full Stack

Este projeto é uma aplicação web completa (Full Stack) desenvolvida como parte da graduação em Ciência da Computação. O sistema simula um e-commerce de frutas, demonstrando a integração entre uma interface moderna em React, uma API em Node.js e persistência de dados em MySQL.

---

## 🚀 Tecnologias Utilizadas

* **Frontend:** React.js, JavaScript (ES6+), HTML5, CSS3.
* **Backend:** Node.js, Express.js.
* **Banco de Dados:** MySQL.
* **Comunicação:** Axios (HTTP Client), CORS.

---

## 📋 Pré-requisitos

Para rodar este projeto, você precisará ter instalado em sua máquina:

1.  [Node.js](https://nodejs.org/) (Versão 14 ou superior)
2.  [MySQL Server](https://dev.mysql.com/downloads/mysql/) (Ou via pacotes como XAMPP/WAMP)
3.  Um gerenciador de banco de dados (ex: MySQL Workbench ou DBeaver)

---

## ⚙️ Instalação e Configuração

Siga o passo a passo abaixo na ordem exata para evitar erros.

### Passo 1: Banco de Dados (MySQL)

O sistema depende de um banco de dados chamado `mydb`.

1.  Abra seu gerenciador MySQL (Workbench).
2.  Execute o script SQL fornecido com o projeto (arquivo `script_banco.sql` ou o código SQL completo).
3.  **Importante:** O script já cria as tabelas necessárias (`Cliente`, `Funcionario`, `Pedido`, etc.) e insere os dados obrigatórios para o sistema funcionar.

> **⚠️ Atenção à Senha do Banco:**
> Verifique o arquivo `backend/db.js`. Ele está configurado para conectar com as seguintes credenciais padrão:
> * **Host:** `localhost`
> * **User:** `dono` (ou `root`)
> * **Password:** `1234` (ou vazio `''` se estiver usando XAMPP padrão)
>
> Se o seu MySQL tiver uma senha diferente, edite o arquivo `backend/db.js` com a sua senha correta.

### Passo 2: Backend (Servidor API)

O backend roda na porta **3001**.

1.  Abra um terminal na pasta raiz do projeto.
2.  Entre na pasta do backend:
    ```bash
    cd backend
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```
4.  Inicie o servidor:
    ```bash
    node server.js
    ```
    *Se tudo estiver correto, você verá:* `Servidor rodando na porta 3001` e `Conectado ao MySQL com sucesso!`.

**Mantenha este terminal aberto.**

### Passo 3: Frontend (Interface React)

O frontend roda na porta **3000**.

1.  Abra um **novo terminal** na pasta raiz do projeto.
2.  Entre na pasta do frontend:
    ```bash
    cd frontend
    ```
3.  Instale as dependências (pode levar alguns minutos):
    ```bash
    npm install
    ```
4.  Inicie a aplicação:
    ```bash
    npm start
    ```

O navegador abrirá automaticamente em `http://localhost:3000`.

---

## 🖥️ Como Utilizar o Sistema

### 1. Tela de Login / Cadastro
Ao abrir o sistema, você verá a tela de autenticação. É uma SPA (Single Page Application), então a troca de telas é instantânea.

* **Para Cadastrar:** Clique em "Cadastre-se aqui".
    * **Nome:** 1 a 30 caracteres.
    * **Documento (CPF):** 1 a 11 caracteres.
    * **Cartão:** Exatamente 16 dígitos.
    * **Senha:** Exatamente 4 dígitos.
* **Para Logar:** Use o CPF e a Senha cadastrados.

### 2. Loja e Carrinho
* Adicione frutas ao carrinho clicando em "Adicionar".
* Gerencie quantidades ou remova itens no painel lateral.
* O cabeçalho exibe o nome do usuário e os 4 últimos dígitos do cartão mascarado.

### 3. Finalizar Compra
1.  Com itens no carrinho, clique no botão verde **"Finalizar Compra"**.
2.  O sistema enviará os dados para a API.
3.  Se aprovado, um alerta confirmará a compra exibindo o cartão mascarado (ex: `XXXXXXXXXXXX1234`).

---

## 📂 Estrutura do Projeto

```text
Fullstack_v2/
│
├── backend/                # Lógica do Servidor
│   ├── db.js               # Conexão com MySQL
│   ├── server.js           # Rotas da API (Login, Cadastro, Checkout)
│   └── package.json        # Dependências do Node
│
├── frontend/               # Interface do Usuário
│   ├── public/             # Arquivo index.html base
│   └── src/
│       ├── App.js          # Controle de rotas (Login vs Loja)
│       ├── Auth.js         # Componente de Login e Cadastro
│       ├── Store.js        # Componente da Loja e Carrinho
│       ├── style.css       # Estilização completa
│       └── index.js        # Ponto de entrada React
│
└── README.md               # Documentação do projeto

```
<img width="1880" height="878" alt="image" src="https://github.com/user-attachments/assets/fdf9deda-f6cb-4372-af60-8a742176959f" />

