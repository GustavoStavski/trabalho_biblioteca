import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function buscarLivro(req, res) {
    try {
        const livrosBD = await prisma.Book.findMany();
        res.status(200).json(livrosBD);
    } catch (error) {
        return res.status(500).json({ mensagem: "Erro no sistema, tente mais tarde." });
    }
}

export async function buscarLivroId(req, res) {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ mensagem: "ID inválido, precisa ser um número." });
        }

        const book = await prisma.Book.findUnique({ where: { id: Number(id) } });

        if (!book) {
            return res.status(404).json({ mensagem: "Nenhum livro encontrado com esse ID." });
        }

        res.status(200).json(book);
    } catch (error) {
        return res.status(500).json({ mensagem: "Erro no sistema, tente mais tarde." });
    }
}

export async function adicionarLivro(req, res) {
    const { title, autor } = req.body;

    if (!title || !autor) {
        return res.status(400).json({ mensagem: "Título e autor são obrigatórios." });
    }

    try {
        const novoLivro = await prisma.Book.create({
            data: { title, autor }
        });

        return res.status(201).json({ mensagem: "Livro cadastrado com sucesso.", novoLivro });
    } catch (error) {
        return res.status(500).json({ mensagem: "Não foi possível cadastrar o livro." });
    }
}

export async function deletarLivro(req, res) {
    const idLivro = parseInt(req.params.id);

    if (isNaN(idLivro)) {
        return res.status(400).json({ mensagem: "ID inválido, precisa ser um número." });
    }

    try {
        const removerLivro = await prisma.Book.delete({ where: { id: Number(idLivro) } });
        res.status(200).json({ mensagem: `O livro "${removerLivro.title}" foi removido.` });
    } catch (error) {
        return res.status(500).json({ mensagem: "Não foi possível remover o livro." });
    }
}

export async function pegarLivroEmprestado(req, res) {
    const idLivroEmprestar = parseInt(req.params.id);

    if (isNaN(idLivroEmprestar)) {
        return res.status(400).json({ mensagem: "ID inválido, precisa ser um número." });
    }

    try {
        const livro = await prisma.Book.findUnique({ where: { id: Number(idLivroEmprestar) } });

        if (!livro) {
            return res.status(404).json({ mensagem: "Esse livro não está no acervo." });
        }

        if (!livro.available) {
            return res.status(400).json({ mensagem: "Esse livro já está emprestado." });
        }

        await prisma.Book.update({
            where: { id: Number(idLivroEmprestar) },
            data: { available: false }
        });

        res.status(200).json({ mensagem: "Livro emprestado com sucesso." });
    } catch (error) {
        return res.status(500).json({ mensagem: "Não foi possível concluir o empréstimo." });
    }
}

export async function devolverLivro(req, res) {
    const idLivroEmprestado = parseInt(req.params.id);

    if (isNaN(idLivroEmprestado)) {
        return res.status(400).json({ mensagem: "ID inválido, precisa ser um número." });
    }

    try {
        const livro = await prisma.Book.findUnique({ where: { id: Number(idLivroEmprestado) } });

        if (!livro) {
            return res.status(404).json({ mensagem: "Esse livro não está no acervo." });
        }

        if (livro.available) {
            return res.status(400).json({ mensagem: "Esse livro já foi devolvido." });
        }

        await prisma.Book.update({
            where: { id: Number(idLivroEmprestado) },
            data: { available: true }
        });

        res.status(200).json({ mensagem: "Livro devolvido com sucesso." });
    } catch (error) {
        return res.status(500).json({ mensagem: "Não foi possível concluir a devolução." });
    }
}

export async function atualizarLivro(req, res) {
    const idAtualizarLivro = parseInt(req.params.id);

    if (isNaN(idAtualizarLivro)) {
        return res.status(400).json({ mensagem: "ID inválido, precisa ser um número." });
    }

    try {
        const { title, autor, available } = req.body;

        if (!title || !autor || available === undefined) {
            return res.status(400).json({ mensagem: "Informe título, autor e disponibilidade para atualizar." });
        }

        await prisma.Book.update({
            where: { id: Number(idAtualizarLivro) },
            data: { title, autor, available }
        });

        res.status(200).json({ mensagem: "Livro atualizado com sucesso." });
    } catch (error) {
        return res.status(500).json({ mensagem: "Não foi possível atualizar o livro." });
    }
}
