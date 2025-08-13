import { json } from "express"
import { validacaoRegistro, validarLogin } from "../middlewares/validator.js"
import UserModel from "../models/UserModel.js"
import { fazerHash, validarPassword } from "../utils/hash.js"

async function registrar(req, res) {
    const { nome, email, password, genero } = req.body
    try {
        //console.log(req.body)
        const { error, value } = validacaoRegistro.validate({ nome, email, password, genero })
        console.log("dados desestruturados: ", value)

        if (error) {
            return res.status(400).json({
                status: false,
                message: error.details[0].message
            })
        }

        const verUsuario = await UserModel.buscarPorEmail(email)

        if (verUsuario) {
            return res.status(409).json({
                status: false,
                message: "usuario ja existe"
            })
        }

        const hashPassword = await fazerHash(password, 12)

        const dadosUsuario = {
            nome,
            email,
            password: hashPassword,
            genero
        }
        console.log("dados processados: ", dadosUsuario)

        const resultado = await UserModel.inserirDados(dadosUsuario)

        return res.status(201).json({
            status: true,
            message: "usuario registrado com sucesso!",
            id: resultado.insertId
        })

    } catch (error) {

        return res.status(500).json({
            status: false,
            message: "erro interno no servidor"
        })

    }
}
async function logar(req, res) {

    const { email, password } = req.body

    try {

        const { error, value } = await validarLogin.validate({ email, password })

        if (error) {
            return res.status(400).json({
                status: false,
                message: error.details[0].message
            })
        }

        const verUsuario = await UserModel.buscarPorEmail(email)


        if (!verUsuario) {
            return res.status(401).json({
                status: false,
                message: "usuario nao autorizado"
            })
        }
        const dbPassword = verUsuario.password
        console.log("teste1 ", dbPassword)

        const resultado = await validarPassword(password, dbPassword)

        if (!resultado) {
            return res.status(401).json({
                status: false,
                message: "Senha incorreta"
            })
        }
        
        return res.status(200).json({
            status: true,
            message: "usuario logado com sucesso"
        })

    } catch (error) {
        console.log(error)
    }

}


export { registrar, logar }