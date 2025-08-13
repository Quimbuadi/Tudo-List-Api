import bcrypt from "bcrypt"

 async function  fazerHash (valor, saltValor){

    const resultado = bcrypt.hash(valor, saltValor)
    return resultado
}

async function validarPassword(password, hashSalvo){

    try {
        const match = await bcrypt.compare(password, hashSalvo)
        return match
        
    } catch (error) {
        console.error("erro ao validar a senha: ", error)
        return false
        
    }

}
export {fazerHash, validarPassword}