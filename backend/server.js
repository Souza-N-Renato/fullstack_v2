const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();

app.use(cors()); // Permite que o React acesse o Node
app.use(express.json());

// ROTA: Cadastro de Cliente
app.post('/register', (req, res) => {
    const { nome, documento, cartao, senha } = req.body;

    // Query SQL para inserir
    const sql = "INSERT INTO Cliente (cpf, nome, cartao, senha) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [documento, nome, cartao, senha], (err, result) => {
        if (err) {
            // Se der erro (ex: CPF duplicado)
            console.log(err);
            res.send({ message: "Erro ao cadastrar. Verifique se o documento já existe." });
        } else {
            res.send({ message: "Sucesso! Cliente cadastrado." });
        }
    });
});

// ROTA: Login
app.post('/login', (req, res) => {
    const { documento, senha } = req.body;

    const sql = "SELECT * FROM Cliente WHERE cpf = ? AND senha = ?";

    db.query(sql, [documento, senha], (err, result) => {
        if (err) {
            res.send({ err: err });
        } 
        
        if (result.length > 0) {
            res.send({ message: "Login efetuado com sucesso!", user: result[0] });
        } else {
            res.send({ message: "Dados não cadastrados ou incorretos." });
        }
    });
});

// ROTA: Finalizar Compra
app.post('/checkout', (req, res) => {
    const { cpf, total } = req.body;
    const dataHoje = new Date().toISOString().slice(0, 10); // Pega data YYYY-MM-DD

    // Inserimos o pedido vinculando ao Funcionario ID 1 (O sistema online)
    const sql = "INSERT INTO Pedido (valor_total, data, cpf, id_funcionario) VALUES (?, ?, ?, 1)";

    db.query(sql, [total, dataHoje, cpf], (err, result) => {
        if (err) {
            console.log(err);
            res.send({ message: "Erro ao processar compra." });
        } else {
            // Se quiser, aqui você poderia fazer um loop para salvar os itens em 'item_do_pedido'
            // Mas para este exercício, salvar o cabeçalho do pedido já basta.
            res.send({ message: "Sucesso" });
        }
    });
});


app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001");
});