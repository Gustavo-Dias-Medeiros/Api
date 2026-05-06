import express from "express";

const app = express()
const PORT = 3000;

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Olá mundo!')
})

const alunos = [
    {nome: "Teste 1", ra: "12345678"},
    {nome: "Teste 2", ra: "87654321"},
]

app.get('/aluno/:id', (req, res) => {
    const id = Number (req.params.id)
    const teste = req.query.teste
    const aluno = alunos[id]
    res.json(aluno)
})

app.post('/aluno', (req, res) => {
})

// Salario (Salario atual, % aumento) = Novo Salário

app.post('/salario', (req, res) => {
    const salarioAtual = req.body.salarioAtual
    const percentualAumento = req.body.percentualAumento
    const novoSalario = salarioAtual + (salarioAtual * percentualAumento / 100)
    res.json({novoSalario})
})

app.listen(PORT, () => {
  console.log(`Server rodando em http://localhost:${PORT}`);
})