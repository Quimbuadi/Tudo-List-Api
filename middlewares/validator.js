import Joi from "joi"

const validacaoRegistro = Joi.object({
    nome: Joi.string().required().min(5).max(50).messages({
        "string.empty": "campo nome e obrigatorio",
        "string.min": "caractere minimo no campo nome e 5",
        "string.max": "maximo de caractere no campo nome e 50",
        "any.required": "campo nome e obrigatorio"
    }),
    email: Joi.string().required().email().messages({
        "any.required": "campo email e obrigatorio",
        "string.empty": "campo email e obrigatorio",
        "string.email": "email informado nao e um email valido"
    }),
    password: Joi.string().required().min(5).message({
        "string.empty": "informe a password",
        "any.required": "informe a password",
        "string.min": "minimo de caracter no campo password 5"
    }),
    genero: Joi.string().valid('m', 'f').required().messages({
        "string.empty": "informe m->masculino ou f->femenino",
        "any.required": "informe m->masculino ou f->femenino"
    })
})

const validarLogin = Joi.object({
    email: Joi.string().required().email().messages({
        "any.required": "campo email e obrigatorio",
        "string.empty": "campo email e obrigatorio",
        "string.email": "email informado nao e um email valido"
    }),
    password: Joi.string().required().min(5).message({
        "string.empty": "informe a password",
        "any.required": "informe a password",
        "string.min": "minimo de caracter no campo password 5"
    })
})

export {validacaoRegistro, validarLogin}

