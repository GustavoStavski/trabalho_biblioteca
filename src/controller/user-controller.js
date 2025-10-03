import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function cadastrarUsuario(req, res) {
    const { username, password } = req.body;

    try {
        if (!username || !password) {
            return res.status(400).json({ mensagem: "Usuário e senha são obrigatórios." });
        }

        const verificarUsernameDB = await prisma.User.findUnique({
            where: { username }
        });

        if (verificarUsernameDB) {
            return res.status(409).json({ mensagem: "Esse nome de usuário já está em uso." });
        }

        if (password.length < 4) {
            return res.status(400).json({ mensagem: "A senha deve ter no mínimo 4 caracteres." });
        }

        const novoUsuario = await prisma.User.create({
            data: {
                username,
                password
            }
        });

        return res.status(201).json({ mensagem: "Usuário cadastrado com sucesso.", novoUsuario });
    } catch (error) {
        return res.status(500).json({ mensagem: "Não foi possível concluir o cadastro." });
    }
}
