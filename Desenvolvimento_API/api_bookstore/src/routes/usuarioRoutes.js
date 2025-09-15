import { Router } from "express";
import { criarUsuario, login } from "../controllers/usuarioController.js";

const router = Router()
//http://localhost:3333/api/usuarios/
router.post('/', criarUsuario)
router.post("/login", login)

export default router;
