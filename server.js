import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = 3000;

app.use(express.json());

app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao acessar o banco'});
  }
});

app.get('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao acessar o banco' });
  }
});

app.post('/users', async (req, res) => {
  const { name, email, password } = req.body; 
  if (!name|| !email|| !password){
    res.status (400).json({error:'Você precisa colocar as informações necessarias'})
  }
  try {
    const newUser = await prisma.user.create({
      data: { name, email, password }
    });
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ error:'Erro ao criar usuário'});
  }
});

app.put('/users/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body; 
  try {
    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email }
    });
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar usuário' });
  }
});

app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({ where: { id: Number(id) } });
    res.json({ message: 'Usuário deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao deletar usuário' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando`);
});
