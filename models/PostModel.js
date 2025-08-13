import pool from "../infra/database.js";

export default class PostModel {

    static async inserirPost(dados) {
        try {
            const { titulo, conteudo, estado } = dados
            const sql = 'INSERT INTO posts (titulo, conteudo, estado) VALUES (?, ?, ?)'
            const [resultado] = await pool.execute(sql, [titulo, conteudo, estado])
            return resultado.insertId
        } catch (error) {
            throw error
        }
    }
    static async inserirPost(dados) {
        try {
            const { titulo, conteudo, estado } = dados
            const sql = 'INSERT INTO posts (titulo, conteudo, estado) VALUES (?, ?, ?)'
            const [resultado] = await pool.execute(sql, [titulo, conteudo, estado])
            return resultado.insertId
        } catch (error) {
            return error.message
        }
    }
    static async inserirPost(dados) {
        try {
            const { titulo, conteudo, estado } = dados
            const sql = 'INSERT INTO posts (titulo, conteudo, estado) VALUES (?, ?, ?)'
            const [resultado] = await pool.execute(sql, [titulo, conteudo, estado])
            return resultado.insertId
        } catch (error) {
            return error.message
        }
    }
}
