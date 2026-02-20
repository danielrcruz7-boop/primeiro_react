import express from "express";
import { conexao } from "./db.js";

const app = express();
const PORTA = 5000;

app.use(express.json());

//ROTA DE TESTE DO BANCO
app.get("/db", async (req, res) => {
    try {
        const [resultado] = await conexao.query("SELECT 1 AS OK");
        res.json(resultado[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ msg: "Erro na conexão com o banco" });
    }
});

//ROTA INICIAL
app.get("/", (req, res) => {
    res.status(200).json({ msg: "Bom dia!" });
});

//LISTAR TODOS OS ALUNOS
app.get("/alunos", async (req, res) => {
    const [resultado] = await conexao.query(`SELECT ID, NOME FROM ALUNOS ORDER BY ID;`);
    res.status(200).json(resultado);
});

//LOCALIZAR ALUNO POR ID
app.get("/alunos/:codigo", async (req, res) => {
    const id = Number(req.params.codigo);

    if (Number.isNaN(id)) return res.status(400).json({ msg: "ID inválido" });

    const [resultado] = await conexao.query(`SELECT ID, NOME FROM ALUNOS WHERE ID = ?`, [id]);

    if (resultado.length === 0) return res.status(404).json({ msg: "Aluno não encontrado" });

    res.status(200).json(resultado[0]);
});

//CADASTRAR ALUNO
app.post("/alunos", async (req, res) => {
    const { nome } = req.body;
    if (!nome) return res.status(400).json({ msg: "Por gentileza, digite o nome" });

    const [resultado] = await conexao.query(`INSERT INTO ALUNOS (NOME) VALUES (?)`, [nome]);
    res.status(201).json({ msg: "Aluno cadastrado", id: resultado.insertId });
});

//ALTERAR ALUNO
app.put("/alunos/:codigo", async (req, res) => {
    const id = Number(req.params.codigo); // Pega o ID da URL
    const { nome } = req.body;            // Pega o nome enviado no body

    if (Number.isNaN(id))                 // Verifica se o ID é válido
        return res.status(400).json({ msg: "ID inválido" });

    if (!nome)                            // Verifica se o nome foi enviado
        return res.status(400).json({ msg: "Digite o nome" });

    try {
        const [resultado] = await conexao.query(
            `UPDATE ALUNOS SET NOME = ? WHERE ID = ?`,
            [nome, id]
        );

        if (resultado.affectedRows === 0) // Nenhum registro alterado
            return res.status(404).json({ msg: "Aluno não encontrado" });

        res.status(200).json({ msg: "Aluno alterado com sucesso" });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ msg: "Erro ao alterar aluno" });
    }
});


//ALTERAR ALUNO
app.put("/alunos/:codigo", async (req, res) => {
    const id = Number(req.params.codigo);
    const { nome } = req.body;

    if (Number.isNaN(id)) return res.status(400).json({ msg: "ID inválido" });
    if (!nome) return res.status(400).json({ msg: "Digitar o nome é obrigatório" });

    const [resultado] = await conexao.query(`UPDATE ALUNOS SET NOME = ? WHERE ID = ?`, [nome, id]);

    if (resultado.affectedRows === 0) return res.status(404).json({ msg: "Aluno não encontrado" });

    res.status(200).json({ msg: "Alteração feita com sucesso" });
});

//DELETAR ALUNO
app.delete("/alunos/:codigo", async (req, res) => {
    const id = Number(req.params.codigo);
    if (Number.isNaN(id)) return res.status(400).json({ msg: "ID inválido" });

    const [resultado] = await conexao.query(`DELETE FROM ALUNOS WHERE ID = ?`, [id]);

    if (resultado.affectedRows === 0) return res.status(404).json({ msg: "Aluno não encontrado" });

    res.status(200).json({ msg: "Aluno removido com sucesso" });
});

//LISTAR ALUNOS COM CURSOS (JOIN)
app.get("/alunos-cursos", async (req, res) => {
    try {
        const [resultado] = await conexao.query(`
            SELECT 
                a.NOME AS aluno, 
                c.NOME_CURSO AS curso
            FROM MATRICULAS m
            INNER JOIN ALUNOS a ON m.ALUNO_ID = a.ID
            INNER JOIN CURSOS c ON m.CURSO_ID = c.ID
            ORDER BY a.ID;
        `);
        res.status(200).json(resultado);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ msg: "Erro ao buscar alunos com cursos" });
    }
});

// INICIAR SERVIDOR
app.listen(PORTA, () => {
    console.log(`Servidor rodando em: http://localhost:${PORTA}`);
});
