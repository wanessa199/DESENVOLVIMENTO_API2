import {usuarioModel} from "../models/association.js"
import bcrypt from "bcryptjs"

export const criarUsuario = async(request, response) =>{
    const {nome, email, senha} = request.body;
    const funcao = request.body.funcao || "comum";

    if(!nome){
        response.status(400).json({mensagem:"nome é obrigatorio"})
        return
    }

     if(!email){
        response.status(400).json({mensagem:"email é obrigatorio"})
        return
    }

     if(!senha){
        response.status(400).json({mensagem:"senha é obrigatorio"})
        return
    }

    const salt = bcrypt.genSaltSync(12)
    const senhaCrypto = bcrypt.hashSync(senha, salt)

    const usuario = {
        nome,
        email,
        senha: senhaCrypto,
        funcao
    }
    try {
        const novoUsuario = await usuarioModel.create(usuario)
        response.status(201).json(novoUsuario)
    } catch (error) {
        console.log(error)
        response.status(500).json({mensagem:"Erro interno ao cxadastrar usuario"})
    }
};

export const login = async(request, response) =>{}