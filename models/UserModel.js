import pool from "../infra/database.js"

class UserModel {

    static async inserirDados(dadosUsuario) {
        const {nome, email, password, genero = 'm'} = dadosUsuario
        const sql = `INSERT INTO usuarios (nome, email, password, genero)
        VALUES (?, ?, ?, ?)`
        const [resultado] = await pool.execute(sql, [nome, email, password, genero])
        return resultado.insertId
    }

    static async buscarPorEmail(email) {
        const sql = 'SELECT * FROM usuarios where email = ? limit 1'
        const [resultado] = await pool.execute(sql, [email])
        return resultado[0] || null
    }

    static async buscarTodos() {
        const sql = 'SELECT * FROM usuarios'
        const [resultado] = await pool.execute(sql)
        return resultado
    }

    static async atualizar(id, dados) {
        const [nome, email, genero] = dados
        const sql = `UPDATE usuarios SET nome = ? email = ?, genero = ?
        WHERE id = ?`
        const [resultado] = await pool.execute(sql, [nome, email, genero], id)
        return resultado.affectedRows > 0
    }

    static async apagar(id) {
        const sql = 'DELETE * FROM usuarios WHERE id = ?'
        const [resultado] = await pool.execute(sql, [id])
        return resultado.affectedRows > 0
    }
}

export default UserModel